import {
  Router,
  RouterLink
} from "./chunk-RKLBOKBA.js";
import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  NgControlStatus,
  NgControlStatusGroup,
  ReactiveFormsModule,
  Validators,
  ɵNgNoValidate
} from "./chunk-TWAVPDRB.js";
import {
  AuthService,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-UY67WCJZ.js";

// src/app/pages/login.component.ts
function LoginComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.error);
  }
}
var LoginComponent = class _LoginComponent {
  constructor(fb, auth, router) {
    this.fb = fb;
    this.auth = auth;
    this.router = router;
    this.error = "";
    this.loading = false;
    this.f = this.fb.nonNullable.group({ username: ["", Validators.required], password: ["", Validators.required] });
  }
  go() {
    this.loading = true;
    this.error = "";
    const { username, password } = this.f.getRawValue();
    this.auth.login(username, password).subscribe({
      next: () => this.router.navigate(["/dashboard"]),
      error: (e) => {
        this.error = e.error?.message || "Cannot reach server";
        this.loading = false;
      }
    });
  }
  static {
    this.\u0275fac = function LoginComponent_Factory(t) {
      return new (t || _LoginComponent)(\u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(Router));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _LoginComponent, selectors: [["app-login"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 15, vars: 4, consts: [[1, "d-flex", "align-items-center", "justify-content-center", "vh-100"], [1, "card", "shadow", "p-4", 2, "width", "360px", 3, "ngSubmit", "formGroup"], [1, "mb-1"], [1, "text-muted"], [1, "alert", "alert-danger", "py-2"], ["placeholder", "Username", "formControlName", "username", 1, "form-control", "mb-2"], ["type", "password", "placeholder", "Password", "formControlName", "password", 1, "form-control", "mb-3"], [1, "btn", "btn-primary", 3, "disabled"], [1, "text-center", "mt-3", "mb-0", "small"], ["routerLink", "/register"]], template: function LoginComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "form", 1);
        \u0275\u0275listener("ngSubmit", function LoginComponent_Template_form_ngSubmit_1_listener() {
          return ctx.go();
        });
        \u0275\u0275elementStart(2, "h4", 2);
        \u0275\u0275text(3, "Vision Grid Academy");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "p", 3);
        \u0275\u0275text(5, "Sign in to continue");
        \u0275\u0275elementEnd();
        \u0275\u0275template(6, LoginComponent_Conditional_6_Template, 2, 1, "div", 4);
        \u0275\u0275element(7, "input", 5)(8, "input", 6);
        \u0275\u0275elementStart(9, "button", 7);
        \u0275\u0275text(10);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(11, "p", 8);
        \u0275\u0275text(12, "No account? ");
        \u0275\u0275elementStart(13, "a", 9);
        \u0275\u0275text(14, "Register");
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275property("formGroup", ctx.f);
        \u0275\u0275advance(5);
        \u0275\u0275conditional(6, ctx.error ? 6 : -1);
        \u0275\u0275advance(3);
        \u0275\u0275property("disabled", ctx.f.invalid || ctx.loading);
        \u0275\u0275advance();
        \u0275\u0275textInterpolate(ctx.loading ? "Signing in..." : "Login");
      }
    }, dependencies: [ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, RouterLink], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(LoginComponent, { className: "LoginComponent" });
})();
export {
  LoginComponent
};
//# sourceMappingURL=chunk-RLUPU4M3.js.map
