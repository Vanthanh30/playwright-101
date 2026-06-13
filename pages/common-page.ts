import type { Locator, Page } from '@playwright/test';
import { Constants } from '@utilities/constants';

interface RangeState {
  min: number;
  max: number;
  value: number;
}

export class CommonPage {
  constructor(private readonly page: Page) {}

  async navigate(url: string): Promise<void> {
    await this.page.goto(url);
  }

  async waitForApplicationRouter(): Promise<void> {
    await this.page.waitForFunction(
      () =>
        Boolean(
          (
            window as typeof window & {
              next?: { router?: unknown };
            }
          ).next?.router,
        ),
      null,
      { timeout: 10_000 },
    );
  }

  async click(locator: Locator): Promise<void> {
    await locator.click();
  }

  async fill(locator: Locator, value: string): Promise<void> {
    await locator.fill(value);
  }

  async selectOptionByLabel(locator: Locator, label: string): Promise<void> {
    await locator.selectOption({ label });
  }

  async press(locator: Locator, key: string): Promise<void> {
    await locator.press(key);
  }

  async inputValue(locator: Locator): Promise<string> {
    return locator.inputValue();
  }

  async waitForJQueryEventHandler(
    locator: Locator,
    eventName: 'click' | 'submit',
  ): Promise<void> {
    try {
      await this.waitForJQueryEvent(locator, eventName, 2_000);
    } catch {
      await this.remountCurrentRoute();
      await this.waitForJQueryEvent(locator, eventName, 10_000);
    }
  }

  private async waitForJQueryEvent(
    locator: Locator,
    eventName: 'click' | 'submit',
    timeout: number,
  ): Promise<void> {
    await locator.waitFor({ state: 'visible' });
    const element = await locator.elementHandle();

    if (!element) {
      throw new Error('The target element is not attached to the page.');
    }

    await this.page.waitForFunction(
      ([target, event]) => {
        const jquery = (
          window as typeof window & {
            jQuery?: {
              _data(
                element: Element,
                key: string,
              ): Record<string, unknown> | undefined;
            };
          }
        ).jQuery;

        return Boolean(jquery?._data(target as Element, 'events')?.[event as string]);
      },
      [element, eventName],
      { timeout },
    );
  }

  private async remountCurrentRoute(): Promise<void> {
    const targetPath = new URL(this.page.url()).pathname;
    const intermediatePath =
      targetPath === Constants.PATHS.inputForm
        ? Constants.PATHS.simpleForm
        : Constants.PATHS.inputForm;
    await this.waitForApplicationRouter();
    await this.page.evaluate(
      async ({ intermediatePath, currentPath }) => {
        const router = (
          window as typeof window & {
            next: {
              router: {
                push(path: string): Promise<boolean>;
              };
            };
          }
        ).next.router;

        await router.push(intermediatePath);
        await router.push(currentPath);
      },
      {
        intermediatePath,
        currentPath: targetPath,
      },
    );
  }

  async getRangeState(locator: Locator): Promise<RangeState> {
    return locator.evaluate((element: HTMLInputElement) => ({
      min: Number(element.min),
      max: Number(element.max),
      value: Number(element.value),
    }));
  }

  async dragRangeSlider(locator: Locator, targetValue: number): Promise<void> {
    await locator.waitFor({ state: 'visible' });
    const { min, max, value } = await this.getRangeState(locator);
    const box = await locator.boundingBox();

    if (!box) {
      throw new Error('The slider is not visible and cannot be dragged.');
    }

    const startRatio = (value - min) / (max - min);
    const targetRatio = (targetValue - min) / (max - min);
    const thumbRadius = box.height / 2;
    const trackWidth = box.width - box.height;
    const startX = box.x + thumbRadius + trackWidth * startRatio;
    const targetX = box.x + thumbRadius + trackWidth * targetRatio;
    const y = box.y + box.height / 2;

    await this.page.mouse.move(startX, y);
    await this.page.mouse.down();
    await this.page.mouse.move(targetX, y, { steps: 20 });
    await this.page.mouse.up();

    const currentValue = Number(await this.inputValue(locator));
    const adjustmentKey = currentValue < targetValue ? 'ArrowRight' : 'ArrowLeft';

    for (
      let remainingSteps = Math.abs(targetValue - currentValue);
      remainingSteps > 0;
      remainingSteps--
    ) {
      await this.press(locator, adjustmentKey);
    }
  }
}
