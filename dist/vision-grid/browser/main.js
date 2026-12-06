import {
  Router,
  RouterOutlet,
  bootstrapApplication,
  provideRouter
} from "./chunk-RKLBOKBA.js";
import {
  AuthService,
  catchError,
  inject,
  provideHttpClient,
  throwError,
  withInterceptors,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵdefineComponent,
  ɵɵelement
} from "./chunk-UY67WCJZ.js";

// src/app/core/auth.guard.ts
var authGuard = () => {
  const a = inject(AuthService);
  return a.token ? true : inject(Router).createUrlTree(["/login"]);
};
var roleGuard = (roles) => () => {
  const a = inject(AuthService);
  return a.hasRole(roles) ? true : inject(Router).createUrlTree(["/dashboard"]);
};

// src/app/app.routes.ts
var routes = [
  { path: "login", loadComponent: () => import("./chunk-RLUPU4M3.js").then((m) => m.LoginComponent) },
  { path: "register", loadComponent: () => import("./chunk-NYFDIQR6.js").then((m) => m.RegisterComponent) },
  { path: "", canActivate: [authGuard], loadComponent: () => import("./chunk-FFYKEEZF.js").then((m) => m.ShellComponent), children: [
    { path: "", pathMatch: "full", redirectTo: "dashboard" },
    { path: "dashboard", loadComponent: () => import("./chunk-ICZS3XE5.js").then((m) => m.DashboardComponent) },
    { path: "users", canActivate: [roleGuard(["super_admin", "admin"])], loadComponent: () => import("./chunk-MOIFR26B.js").then((m) => m.UsersComponent) },
    { path: "audit-logs", canActivate: [roleGuard(["super_admin"])], loadComponent: () => import("./chunk-6P2YZXWM.js").then((m) => m.AuditComponent) }
  ] },
  { path: "**", redirectTo: "" }
];

// src/app/core/auth.interceptor.ts
var authInterceptor = (req, next) => {
  const auth = inject(AuthService), router = inject(Router);
  if (auth.token)
    req = req.clone({ setHeaders: { Authorization: `Bearer ${auth.token}` } });
  return next(req).pipe(catchError((e) => {
    if (e.status === 401 && !req.url.includes("/auth/login")) {
      auth.logout();
      router.navigate(["/login"]);
    }
    return throwError(() => e);
  }));
};

// src/app/app.config.ts
var appConfig = { providers: [provideRouter(routes), provideHttpClient(withInterceptors([authInterceptor]))] };

// src/app/app.component.ts
var AppComponent = class _AppComponent {
  static {
    this.\u0275fac = function AppComponent_Factory(t) {
      return new (t || _AppComponent)();
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AppComponent, selectors: [["app-root"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 1, vars: 0, template: function AppComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275element(0, "router-outlet");
      }
    }, dependencies: [RouterOutlet], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AppComponent, { className: "AppComponent" });
})();

// src/main.ts
bootstrapApplication(AppComponent, appConfig).catch(console.error);
//# sourceMappingURL=main.js.map
