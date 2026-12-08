# Frontend Technologies Comparison: React + Mantine vs Flutter vs Angular
## 1. General Overview

This document compares three technologies for developing the web client of the AREA project:

**React + Mantine:** A UI library (React) written in TypeScript, combined with Mantine, a component library providing 100+ components and hooks.
**Flutter:** Google's UI toolkit written in Dart, targeting mobile, web and desktop from a single codebase.
**Angular:** A complete front-end framework written in TypeScript, maintained by Google.

The objective is to compare these technologies across 11 categories, considering the requirements of our project: a web client and a mobile client consuming the same NestJS REST API, built in a few weeks.

The evaluations are qualitative:

3: Excellent
2: Good, with some limitations or additional implementation effort
1: More complex to implement or a less mature ecosystem in certain areas.

**Important**: React is a library, while Angular and Flutter are complete frameworks. React is therefore evaluated together with Mantine and the usual libraries of its ecosystem (React Router, TanStack Query, zod), which together cover the scope of a framework.

## 2. Security
| Criterion | React + Mantine | Flutter | Angular |
|:---:|:---:|:---:|:---:|
| XSS protection | **3** JSX escapes all rendered values by default; `dangerouslySetInnerHTML` must be explicit | **3** Canvas rendering, no HTML injection surface for widgets | **3** Built-in contextual sanitization of templates and bindings |
| Authentication (OAuth2, JWT) | **3** Bearer token via axios interceptor, mature OAuth2/OIDC client libraries | **2** Packages available (`oauth2`, `flutter_appauth`), web redirect flows need more setup | **3** HTTP interceptors, `angular-oauth2-oidc` |
| Token storage | **3** In memory or HttpOnly cookie, standard browser options | **2** `flutter_secure_storage` on mobile, falls back to browser storage on web | **3** Same options as React (memory, HttpOnly cookie) |
| Input validation | **3** `@mantine/form` validators, zod for runtime validation of API responses | **3** `Form` + validators | **3** Reactive Forms validators |
| CSRF / CORS handling | **3** Standard browser model, Vite dev proxy for same-origin calls | **2** Standard browser model on web, not applicable on mobile; less documented | **3** Built-in XSRF support in `HttpClient` |
| Vulnerability management | **3** `npm audit`, Dependabot; 0 vulnerabilities on the POC | **2** `dart pub outdated`, OSV scanner; smaller advisory database | **3** `npm audit`, Dependabot, coordinated major releases |
| Content Security Policy compatibility | **3** Works under a strict CSP (no `eval`) | **2** CanvasKit / WASM renderer needs a relaxed CSP (`wasm-unsafe-eval`) | **3** Works under a strict CSP, Trusted Types support |
| Dependency surface | **2** Many small npm packages to keep track of | **3** Few dependencies, large standard SDK | **3** Most features provided by the framework itself |

Analysis:

None of these technologies makes an application secure by itself: tokens, OAuth flows and secrets are mostly handled by the backend.

React and Angular both follow the standard browser security model, escape rendered content by default and work under a strict Content Security Policy. Angular goes slightly further with built-in sanitization and XSRF support.

Flutter Web renders into a canvas, which removes the HTML injection surface, but its WebAssembly renderer requires a relaxed CSP and secure storage is weaker on the web than on mobile.

React's main risk is its large number of npm dependencies, which is mitigated by `npm audit` and Dependabot in the CI.

## 3. Performance and Efficiency
| Criterion | React + Mantine | Flutter | Angular |
|:---:|:---:|:---:|:---:|
| Initial load time | **3** ~164 kB gzipped JS for the whole POC, code splitting possible | **1** Engine + CanvasKit (several MB) loaded before the first frame | **2** Good with lazy-loaded routes, heavier baseline |
| Runtime rendering | **3** Virtual DOM, optional React Compiler for automatic memoization | **3** Very smooth rendering at 60/120 fps | **3** Signals and fine-grained change detection |
| Bundle size | **3** Tree-shaking with Vite | **1** Large mandatory runtime | **2** Tree-shaking, larger framework baseline |
| Memory consumption | **3** Low | **2** Higher (canvas and engine) | **3** Low |
| Build time | **3** ~1 s production build on the POC (Vite) | **2** Slower web builds | **2** Faster since the esbuild-based builder, still heavier |

Analysis:

For a web client, React and Angular use the native DOM and load fast.

Flutter Web must download its rendering engine before showing anything: this is acceptable for an application used daily, but penalizing for a first visit or a landing page.

On the POC, the whole "My AREAs" page with Mantine weighs about 164 kB of gzipped JavaScript, without any optimization (route-level code splitting can reduce it).

## 4. Productivity and Developer Experience
| Criterion | React + Mantine | Flutter | Angular |
|:---:|:---:|:---:|:---:|
| Team's prior knowledge | **3** Team already uses TypeScript, React and Next.js | **1** Dart and Flutter are new to the team | **2** TypeScript known, Angular concepts (DI, RxJS, decorators) are new |
| Learning curve | **3** Low | **2** Medium (new language + widget model) | **1** Steep (RxJS, DI, modules) |
| Setup time | **3** A few minutes with Vite | **2** SDK + platform toolchains to install | **2** Angular CLI, heavier project structure |
| Hot reload | **3** Instant HMR with Vite | **3** Excellent stateful hot reload | **2** Good, slower on large projects |
| Boilerplate | **3** Low | **2** Verbose widget trees | **1** High (services, modules, decorators) |
| Tooling and debugging | **3** Browser DevTools, React DevTools, TanStack Query DevTools | **3** Flutter DevTools | **3** Angular DevTools |

Analysis:

This is the most decisive category for a project of a few weeks.

The team already uses TypeScript and React (Next.js): the POC page (list, filters, creation stepper, dark mode) was built only with Mantine components, without learning a new language.

Flutter would require learning a new language. Angular would require learning many framework-specific concepts and writing much more code for the same result.

## 5. UI Components and Design
| Criterion | React + Mantine | Flutter | Angular |
|:---:|:---:|:---:|:---:|
| Ready-to-use components | **3** Mantine: 100+ components (Stepper, Modal, Switch, Skeleton, AppShell…) | **3** Material and Cupertino widgets built-in | **2** Angular Material: solid but smaller set (no skeleton, notification center or rich inputs) |
| Forms | **3** `@mantine/form`: per-field validation, used for the stepper | **2** Functional but verbose | **3** Reactive Forms, very complete |
| Theming and dark mode | **3** Built-in color scheme manager, one-line theme | **3** ThemeData, dark theme | **2** Material theming, more CSS work |
| Notifications and modals | **3** `@mantine/notifications`, `@mantine/modals` (confirm modal in one call) | **3** SnackBar, dialogs | **2** MatSnackBar, MatDialog (more setup) |
| Customization | **3** CSS modules, style props, CSS variables | **3** Full control on every pixel | **2** Overriding Material styles can be tedious |

Analysis:

Every screen required by AREA (login, service list, AREA creation, AREA management) can be built with Mantine components without custom UI work.

Flutter offers an equally rich widget catalog. Angular Material is more limited, and its visual customization takes more effort.

## 6. Responsiveness and Accessibility
| Criterion | React + Mantine | Flutter | Angular |
|:---:|:---:|:---:|:---:|
| Responsive layout | **3** Responsive props (`cols={{ base: 1, sm: 2, lg: 3 }}`), `visibleFrom` | **2** LayoutBuilder / MediaQuery, manual breakpoints | **3** CDK Layout / CSS |
| Accessibility (WCAG) | **3** Semantic HTML, ARIA handled by Mantine components | **2** Semantics tree, partial support on the web | **3** CDK a11y, semantic HTML |
| Keyboard navigation | **3** Focus trap in modals, keyboard support built-in | **2** Needs extra work on the web | **3** Built-in |
| SEO and browser features | **3** Real DOM (text selection, Ctrl+F, extensions) | **1** Canvas: no text selection by default, poor SEO | **3** Real DOM |

Analysis:

React and Angular produce real HTML: screen readers, keyboard navigation, text selection and browser extensions work natively.

Flutter Web renders into a canvas and rebuilds an accessibility tree on top of it, which remains less reliable than native HTML.

## 7. Maintainability and Code Quality
| Criterion | React + Mantine | Flutter | Angular |
|:---:|:---:|:---:|:---:|
| Static typing | **3** TypeScript strict | **3** Dart sound null safety | **3** TypeScript strict |
| Project structure | **2** Free: conventions must be defined by the team (`api/`, `pages/`, `components/`) | **2** Free: conventions to define | **3** Imposed by the framework |
| Unit testing | **3** Vitest + Testing Library | **3** flutter_test, widget tests | **3** Jasmine/Karma or Jest |
| End-to-end testing | **3** Playwright, Cypress | **2** integration_test, less mature on the web | **3** Playwright, Cypress |
| Linting / formatting | **3** oxlint (same as backend), Prettier | **3** dart analyze, dart format | **3** ESLint, Prettier |
| Ease of upgrading | **2** Several independent libraries to upgrade | **3** Single SDK | **2** `ng update`, but frequent major versions |

Analysis:

Angular is the most opinionated framework: its structure is imposed, which helps large teams.

React leaves the structure to the team: we defined one in the POC (`api/`, `auth/`, `components/`, `pages/`, `types/`) and will keep it for the project.

Using TypeScript and oxlint on both sides keeps the same tooling for the whole team.

## 8. Ecosystem and Community
| Criterion | React + Mantine | Flutter | Angular |
|:---:|:---:|:---:|:---:|
| Community size | **3** Largest front-end community | **3** Large and growing | **3** Large |
| Libraries | **3** Largest library ecosystem (npm) | **2** pub.dev, fewer web-specific packages | **3** npm, plus Angular-specific libraries |
| Documentation | **3** react.dev and mantine.dev, with interactive examples | **3** Excellent | **3** Excellent |
| Backing and longevity | **3** Meta, very wide adoption | **3** Google | **3** Google |
| Job market relevance | **3** Most requested front-end skill | **2** Mostly mobile positions | **3** Strong in large companies |

Analysis:

All three technologies are mature and backed by large companies.

React has the largest ecosystem, which matters for AREA: OAuth clients, SDKs of third-party services and UI libraries are almost always available for React first.

## 9. Integration with the Backend
| Criterion | React + Mantine | Flutter | Angular |
|:---:|:---:|:---:|:---:|
| Same language as the backend | **3** TypeScript, like NestJS | **1** Dart | **3** TypeScript, like NestJS |
| Shared types / DTOs | **3** Types or an OpenAPI-generated client from the NestJS Swagger | **2** OpenAPI generator for Dart | **3** Same as React |
| HTTP client and cache | **3** TanStack Query: cache, retries, loading/error states | **2** `http`/`dio`, state management to choose | **3** HttpClient + RxJS |

Analysis:

The backend uses NestJS (TypeScript) and exposes a Swagger documentation.

With a TypeScript front-end, the whole team works in a single language, and the API client and types can be generated from the backend's OpenAPI specification.

## 10. Mobile Strategy
| Criterion | React + Mantine | Flutter | Angular |
|:---:|:---:|:---:|:---:|
| Mobile client | **2** React Native (Expo): separate UI, same language | **3** Same codebase as the web | **1** No native solution (Ionic / Capacitor as a wrapper) |
| Code sharing web ↔ mobile | **2** Types, API client, hooks and business logic shared; UI rewritten | **3** Almost everything shared | **1** Logic only, through a wrapper |
| Native look and performance on mobile | **3** Native components with React Native | **3** Excellent | **2** WebView |

Analysis:

This is Flutter's main advantage: one codebase for the web and mobile clients.

With React, the mobile client will be built with React Native (Expo). Mantine does not work on React Native, so the UI must be written twice. However, the language, the tools (TanStack Query, zod) and the non-UI code (`types/`, `api/`, business logic) can be shared, ideally in a shared package.

Angular has no equivalent: the mobile client would have to use a WebView wrapper or another technology.

## 11. Deployment and DevOps
| Criterion | React + Mantine | Flutter | Angular |
|:---:|:---:|:---:|:---:|
| Build output | **3** Static files (HTML/JS/CSS) | **3** Static files | **3** Static files |
| Docker | **3** Multi-stage build (Node → nginx) | **2** Flutter SDK image, heavier | **3** Multi-stage build (Node → nginx) |
| CI/CD | **3** Same Node.js image as the backend for lint, test and build | **2** Separate Flutter toolchain | **3** Same Node.js image as the backend |
| Hosting | **3** Any static host or nginx | **3** Any static host | **3** Any static host |

Analysis:

All three produce static files that are easy to serve with nginx in the project's Docker Compose.

React and Angular reuse the backend's Node.js toolchain in the CI, while Flutter requires its own SDK.

## 12. Licensing
| Criterion | React + Mantine | Flutter | Angular |
|:---:|:---:|:---:|:---:|
| Main license | **3** MIT (React, Mantine) | **3** BSD-3-Clause | **3** MIT |
| Commercial usage | **3** Permitted | **3** Permitted | **3** Permitted |
| Licensing constraints | **3** Minimal, subject to dependencies' licenses | **3** Minimal | **3** Minimal |

Analysis:

All three are open source and free for commercial use. The licenses of third-party dependencies still need to be checked.

## 13. Overall Comparison

| Category | React + Mantine | Flutter | Angular |
|:---:|:---:|:---:|:---:|
| Security | **23/24** | **19/24** | **24/24** |
| Performance | **15/15** | **9/15** | **12/15** |
| Productivity | **18/18** | **13/18** | **11/18** |
| UI components | **15/15** | **14/15** | **11/15** |
| Responsiveness / a11y | **12/12** | **7/12** | **12/12** |
| Maintainability | **16/18** | **16/18** | **17/18** |
| Ecosystem | **15/15** | **13/15** | **15/15** |
| Backend integration | **9/9** | **5/9** | **9/9** |
| Mobile strategy | **7/9** | **9/9** | **4/9** |
| Deployment | **12/12** | **10/12** | **12/12** |
| Licensing | **9/9** | **9/9** | **9/9** |
| Total | **151/156 (96.79%)** | **124/156 (79.49%)** | **136/156 (87.18%)** |

## 14. Practical Evidence: POC_front

To validate the choice, a standalone proof of concept was built in [`POC_front/`](./POC_front). It reproduces the main screen of AREA with mocked data and does not need any backend.

| Feature | Implementation |
|:---:|:---:|
| "My AREAs" page | Cards action → reaction, enable/disable switch, confirmed deletion |
| Search and filters | Debounced search, filter chips by service |
| AREA creation | 3-step Mantine `Stepper` with per-step validation |
| Loading / empty states | Skeletons, empty state with call to action |
| Responsive + dark mode | 1 to 3 column grid, color scheme toggle |

Measured results on the POC:

- Production build: about 1 second (Vite).
- Bundle: about 164 kB of gzipped JavaScript and 37 kB of gzipped CSS for the whole application, without code splitting.
- `npm audit`: 0 known vulnerabilities.
- `oxlint`: 0 warnings.
- No custom UI component was needed: every element of the page comes from Mantine.

See [`POC_front/README.md`](./POC_front/README.md) to run it (`npm install && npm run dev`).

## 15. Conclusion and Technology Selection
### Selected Technology: React + Mantine

After comparing React + Mantine, Flutter and Angular across the different evaluation criteria, we have decided to use React with Mantine as the front-end technology for the web client of our project.

React + Mantine offers the best overall balance for our requirements, particularly in terms of productivity, web performance, accessibility and integration with our NestJS backend.

Our application is mostly made of forms, lists and configuration screens (connecting services, creating and managing AREAs). Mantine provides all the components needed for these screens, so the team can focus on the features instead of building UI components.

Using TypeScript on both the front-end and the backend allows the whole team to work in a single language, to share types and to generate the API client from the backend's Swagger documentation.

Another important factor in our decision is the team's existing knowledge of React and TypeScript. Since the team already masters these technologies, we can focus on developing the application's features rather than learning a new language (Dart) or a new set of framework concepts (Angular's dependency injection and RxJS).

Flutter remains a credible alternative thanks to its single codebase for web and mobile. However, its weaker web performance and accessibility, and the cost of learning Dart within the project's timeframe, outweigh this advantage. For the mobile client, we plan to use React Native (Expo), which keeps the same language, tools and non-UI code as the web client.

Finally, React + Mantine was selected because it best matches our project's technical requirements while allowing us to take advantage of the team's existing skills.

## 16. Official Documentation and References
- **React:** [Official React Documentation](https://react.dev/)
- **Mantine:** [Official Mantine Documentation](https://mantine.dev/)
- **Flutter:** [Official Flutter Documentation](https://docs.flutter.dev/)
- **Flutter Web:** [Web renderers](https://docs.flutter.dev/platform-integration/web/renderers)
- **Angular:** [Official Angular Documentation](https://angular.dev/)
- **Angular Security:** [Angular Security Guide](https://angular.dev/best-practices/security)
- **React Native:** [Expo Documentation](https://docs.expo.dev/)
- **Vite:** [Official Vite Documentation](https://vite.dev/)
- **Security:** [OWASP Cross Site Scripting Prevention Cheat Sheet](https://cheatsheetseries.owasp.org/cheatsheets/Cross_Site_Scripting_Prevention_Cheat_Sheet.html)
- **Security:** [OWASP JSON Web Token Cheat Sheet (concepts apply to any stack)](https://cheatsheetseries.owasp.org/cheatsheets/JSON_Web_Token_for_Java_Cheat_Sheet.html)

Methodological note: The evaluations in this document are qualitative assessments. Only React + Mantine was implemented in a proof of concept; the figures given in section 14 were measured on it.
