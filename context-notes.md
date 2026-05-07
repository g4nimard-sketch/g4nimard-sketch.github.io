# Context Notes

## 2026-05-07

- The repository started with only `.git`, so a small static site is the simplest implementation.
- The page is written in Korean because the requested audience and instructions are Korean.
- The schedule section links to the official Buffalo Bills schedule instead of hardcoding season games, because NFL schedule details can change and the requested plan favored official links.
- The page avoids embedding the official logo or team-owned images. Visual identity is expressed with Bills-inspired blue, red, white, and custom layout elements.
- Historical facts use stable, high-level milestones: AFL franchise roots, 1964 and 1965 AFL titles, four consecutive Super Bowl appearances, the playoff drought ending in 2017, and the Josh Allen era.
- Browser verification opened `index.html` through the in-app browser, confirmed the page title and Korean DOM content, tested the mobile menu toggle, and found no console errors.
- Commit was attempted with message `버팔로 빌스 팬 페이지 추가`, but Git stopped because `user.name` and `user.email` are not configured in this repository or globally.
- Browser review comments asked for a smoother hero CTA and more beginner NFL formation context, so the CTA now reads `빌스 입문 가이드` and the new fan section includes short offense and defense formation cards.
- Follow-up browser verification confirmed the updated CTA text, the revised guide heading, the formation cards, the CTA scroll behavior, and no console errors.
- Schedule section review asked for the heading to stay on one desktop line, so the heading now has a section-specific width override instead of changing the shared heading style.
- Browser verification confirmed the schedule heading renders on one desktop line and no console errors are present.
