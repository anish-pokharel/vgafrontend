import {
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
  API,
  HttpClient,
  __objRest,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵclassProp,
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

// src/app/pages/register.component.ts
function RegisterComponent_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.success);
  }
}
function RegisterComponent_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 5);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.error);
  }
}
function RegisterComponent_Conditional_8_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275text(1, "3+ characters: letters, numbers, . or _");
    \u0275\u0275elementEnd();
  }
}
function RegisterComponent_Conditional_8_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275text(1, "At least 8 characters");
    \u0275\u0275elementEnd();
  }
}
function RegisterComponent_Conditional_8_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 11);
    \u0275\u0275text(1, "Passwords do not match");
    \u0275\u0275elementEnd();
  }
}
function RegisterComponent_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "label", 8);
    \u0275\u0275text(1, "Full name");
    \u0275\u0275elementEnd();
    \u0275\u0275element(2, "input", 9);
    \u0275\u0275elementStart(3, "label", 8);
    \u0275\u0275text(4, "Username");
    \u0275\u0275elementEnd();
    \u0275\u0275element(5, "input", 10);
    \u0275\u0275template(6, RegisterComponent_Conditional_8_Conditional_6_Template, 2, 0, "div", 11);
    \u0275\u0275elementStart(7, "label", 8);
    \u0275\u0275text(8, "Email (optional)");
    \u0275\u0275elementEnd();
    \u0275\u0275element(9, "input", 12);
    \u0275\u0275elementStart(10, "label", 8);
    \u0275\u0275text(11, "Password");
    \u0275\u0275elementEnd();
    \u0275\u0275element(12, "input", 13);
    \u0275\u0275template(13, RegisterComponent_Conditional_8_Conditional_13_Template, 2, 0, "div", 11);
    \u0275\u0275elementStart(14, "label", 8);
    \u0275\u0275text(15, "Confirm password");
    \u0275\u0275elementEnd();
    \u0275\u0275element(16, "input", 14);
    \u0275\u0275template(17, RegisterComponent_Conditional_8_Conditional_17_Template, 2, 0, "div", 11);
    \u0275\u0275elementStart(18, "button", 15);
    \u0275\u0275text(19);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275classProp("is-invalid", ctx_r0.bad("name"));
    \u0275\u0275advance(3);
    \u0275\u0275classProp("is-invalid", ctx_r0.bad("username"));
    \u0275\u0275advance();
    \u0275\u0275conditional(6, ctx_r0.bad("username") ? 6 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275classProp("is-invalid", ctx_r0.bad("email"));
    \u0275\u0275advance(3);
    \u0275\u0275classProp("is-invalid", ctx_r0.bad("password"));
    \u0275\u0275advance();
    \u0275\u0275conditional(13, ctx_r0.bad("password") ? 13 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275classProp("is-invalid", ctx_r0.f.hasError("mismatch") && ctx_r0.f.controls.confirm.touched);
    \u0275\u0275advance();
    \u0275\u0275conditional(17, ctx_r0.f.hasError("mismatch") && ctx_r0.f.controls.confirm.touched ? 17 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", ctx_r0.f.invalid || ctx_r0.loading);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.loading ? "Submitting..." : "Register");
  }
}
var RegisterComponent = class _RegisterComponent {
  constructor(fb, http) {
    this.fb = fb;
    this.http = http;
    this.loading = false;
    this.error = "";
    this.success = "";
    this.f = this.fb.nonNullable.group({
      name: ["", Validators.required],
      username: ["", [Validators.required, Validators.minLength(3), Validators.pattern(/^[a-zA-Z0-9_.]+$/)]],
      email: ["", Validators.email],
      password: ["", [Validators.required, Validators.minLength(8)]],
      confirm: ["", Validators.required]
    }, { validators: (g) => g.get("password")?.value === g.get("confirm")?.value ? null : { mismatch: true } });
  }
  bad(c) {
    const x = this.f.controls[c];
    return x.invalid && x.touched;
  }
  submit() {
    this.loading = true;
    this.error = "";
    const _a = this.f.getRawValue(), { confirm } = _a, body = __objRest(_a, ["confirm"]);
    this.http.post(`${API}/auth/register`, body).subscribe({
      next: (r) => {
        this.success = r.message;
        this.loading = false;
      },
      error: (e) => {
        this.error = e.error?.errors?.[0]?.msg || e.error?.message || "Cannot reach server";
        this.loading = false;
      }
    });
  }
  static {
    this.\u0275fac = function RegisterComponent_Factory(t) {
      return new (t || _RegisterComponent)(\u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(HttpClient));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _RegisterComponent, selectors: [["app-register"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 13, vars: 4, consts: [[1, "d-flex", "align-items-center", "justify-content-center", "min-vh-100", "py-4"], [1, "card", "shadow", "p-4", 2, "width", "400px", 3, "ngSubmit", "formGroup"], [1, "mb-1"], [1, "text-muted"], [1, "alert", "alert-success"], [1, "alert", "alert-danger", "py-2"], [1, "text-center", "mt-3", "mb-0", "small"], ["routerLink", "/login"], [1, "form-label", "small", "mb-0"], ["formControlName", "name", 1, "form-control", "mb-2"], ["formControlName", "username", 1, "form-control", "mb-2"], [1, "text-danger", "small", "mb-2"], ["type", "email", "formControlName", "email", 1, "form-control", "mb-2"], ["type", "password", "formControlName", "password", 1, "form-control", "mb-2"], ["type", "password", "formControlName", "confirm", 1, "form-control", "mb-3"], [1, "btn", "btn-primary", 3, "disabled"]], template: function RegisterComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "form", 1);
        \u0275\u0275listener("ngSubmit", function RegisterComponent_Template_form_ngSubmit_1_listener() {
          return ctx.submit();
        });
        \u0275\u0275elementStart(2, "h4", 2);
        \u0275\u0275text(3, "Create account");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(4, "p", 3);
        \u0275\u0275text(5, "Vision Grid Academy");
        \u0275\u0275elementEnd();
        \u0275\u0275template(6, RegisterComponent_Conditional_6_Template, 2, 1, "div", 4)(7, RegisterComponent_Conditional_7_Template, 2, 1, "div", 5)(8, RegisterComponent_Conditional_8_Template, 20, 15);
        \u0275\u0275elementStart(9, "p", 6);
        \u0275\u0275text(10, "Already registered? ");
        \u0275\u0275elementStart(11, "a", 7);
        \u0275\u0275text(12, "Login");
        \u0275\u0275elementEnd()()()();
      }
      if (rf & 2) {
        \u0275\u0275advance();
        \u0275\u0275property("formGroup", ctx.f);
        \u0275\u0275advance(5);
        \u0275\u0275conditional(6, ctx.success ? 6 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(7, ctx.error ? 7 : -1);
        \u0275\u0275advance();
        \u0275\u0275conditional(8, !ctx.success ? 8 : -1);
      }
    }, dependencies: [ReactiveFormsModule, \u0275NgNoValidate, DefaultValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName, RouterLink], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(RegisterComponent, { className: "RegisterComponent" });
})();
export {
  RegisterComponent
};
//# sourceMappingURL=chunk-NYFDIQR6.js.map
