import { test } from '@playwright/test';

export function step(name: string) {
  return function <This, Args extends unknown[], Return>(
    target: (this: This, ...args: Args) => Promise<Return>,
    context: ClassMethodDecoratorContext<This, typeof target>,
  ) {
    return async function (this: This, ...args: Args): Promise<Return> {
      const stepName = name || String(context.name);
      return test.step(stepName, () => target.apply(this, args));
    };
  };
}
