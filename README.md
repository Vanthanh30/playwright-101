# Playwright TypeScript - TestMu AI Selenium Playground

Dự án tự động hóa ba scenario bằng Playwright Test, TypeScript và Node.js.

## Cấu trúc

```text
locators/       Locator tập trung theo từng màn hình
pages/
  base-page.ts  Fixture mở rộng của Playwright
  common-page.ts
  ui/           Page Object theo feature
models/         TypeScript interface
data/           Test data có type
utilities/      Constants, assertion helper và step logging
translations/   Nguồn duy nhất cho UI text
tests/          Spec chỉ điều phối page object
```

Quy ước chính:

- Spec không chứa locator, URL, UI string hoặc `expect()` trực tiếp.
- Page object không thao tác trực tiếp với `page` hoặc `Locator`.
- Action đi qua `CommonPage`; assertion DOM/Page đi qua `AssertHelper`.
- Locator được khai báo trong `locators/`.
- Test data và UI text được tách khỏi spec.

## Cài đặt

```powershell
npm install
npx playwright install chromium
```

## Chạy local

```powershell
npm test
```

Chạy có giao diện browser:

```powershell
npm run test:headed
```

## Chạy trên TestMu AI

Tạo file `.env` từ `.env.example`, sau đó nhập credential trong trang Profile của TestMu AI:

```env
LT_USERNAME=your_testmu_username
LT_ACCESS_KEY=your_testmu_access_key
```

Chạy toàn bộ test trên hai tổ hợp:

- Windows 10 + Chrome
- macOS Monterey + Playwright WebKit

```powershell
npm run test:cloud
```

Chạy riêng từng tổ hợp:

```powershell
npm run test:cloud:windows
npm run test:cloud:macos
```

Có thể đặt tên build trước khi chạy:

```powershell
$env:LT_BUILD_NAME="Playwright Assignment Build"
npm run test:cloud
```

## Locator đã sử dụng

- `getByText`
- `getByRole`
- `getByPlaceholder`
- `locator`

## Test scenarios

1. Simple Form Demo: nhập và kiểm tra message.
2. Drag & Drop Sliders: kéo slider từ giá trị mặc định 15 tới 95.
3. Input Form Submit: kiểm tra validation, điền form và kiểm tra thông báo thành công.

> Lưu ý: link `drag-and-drop-demo` trong đề bài là demo kéo/thả file. Link
> `Drag & Drop Sliders` trên Selenium Playground hiện điều hướng tới
> `/selenium-playground/drag-drop-range-sliders-demo/`, nên test sử dụng route này.
