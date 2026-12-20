/** Use only browser-confirmed same-origin history; never guess from history.length. */
export function navigateAcademyBack(
  router: { back(): void; push(href: string): void },
  parentHref: string,
  browser: { history: { length: number }; navigation?: { canGoBack: boolean } },
): void {
  if (browser.navigation?.canGoBack === true) router.back();
  else router.push(parentHref);
}
