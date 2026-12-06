import {
  DefaultValueAccessor,
  FormBuilder,
  FormControlName,
  FormGroupDirective,
  NgControlStatus,
  NgControlStatusGroup,
  NgSelectOption,
  ReactiveFormsModule,
  SelectControlValueAccessor,
  Validators,
  ɵNgNoValidate,
  ɵNgSelectMultipleOption
} from "./chunk-TWAVPDRB.js";
import {
  API,
  AuthService,
  HttpClient,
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
  ɵɵgetCurrentView,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵresetView,
  ɵɵrestoreView,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-UY67WCJZ.js";

// src/app/pages/users.component.ts
var _forTrack0 = ($index, $item) => $item._id;
var _c0 = () => ["super_admin"];
function UsersComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 16);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275classProp("alert-success", ctx_r0.ok)("alert-danger", !ctx_r0.ok);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.msg);
  }
}
function UsersComponent_For_16_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "option", 11);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const r_r2 = ctx.$implicit;
    \u0275\u0275property("value", r_r2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(r_r2);
  }
}
function UsersComponent_For_34_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 21);
    \u0275\u0275listener("click", function UsersComponent_For_34_Conditional_13_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const u_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.del(u_r4));
    });
    \u0275\u0275text(1, "Delete");
    \u0275\u0275elementEnd();
  }
}
function UsersComponent_For_34_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "td");
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "td");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "td")(8, "span", 17);
    \u0275\u0275text(9);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(10, "td", 18)(11, "button", 19);
    \u0275\u0275listener("click", function UsersComponent_For_34_Template_button_click_11_listener() {
      const u_r4 = \u0275\u0275restoreView(_r3).$implicit;
      const ctx_r0 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r0.toggle(u_r4));
    });
    \u0275\u0275text(12);
    \u0275\u0275elementEnd();
    \u0275\u0275template(13, UsersComponent_For_34_Conditional_13_Template, 2, 0, "button", 20);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const u_r4 = ctx.$implicit;
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(u_r4.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(u_r4.username);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(u_r4.role);
    \u0275\u0275advance(2);
    \u0275\u0275classProp("bg-success", u_r4.isActive)("bg-secondary", !u_r4.isActive);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(u_r4.isActive ? "Active" : "Inactive");
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(u_r4.isActive ? "Disable" : "Enable");
    \u0275\u0275advance();
    \u0275\u0275conditional(13, ctx_r0.auth.hasRole(\u0275\u0275pureFunction0(10, _c0)) ? 13 : -1);
  }
}
function UsersComponent_ForEmpty_35_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 22);
    \u0275\u0275text(2, "No users found");
    \u0275\u0275elementEnd()();
  }
}
var UsersComponent = class _UsersComponent {
  constructor(http, fb, auth) {
    this.http = http;
    this.fb = fb;
    this.auth = auth;
    this.items = [];
    this.total = 0;
    this.page = 1;
    this.q = "";
    this.msg = "";
    this.ok = true;
    this.roles = ["admin", "receptionist", "staff", "teacher", "super_admin"];
    this.f = this.fb.nonNullable.group({ name: ["", Validators.required], username: ["", [Validators.required, Validators.minLength(3)]], password: ["", [Validators.required, Validators.minLength(8)]], role: ["staff"] });
  }
  ngOnInit() {
    this.load();
  }
  load() {
    this.http.get(`${API}/users`, { params: { page: this.page, limit: 10, search: this.q } }).subscribe((r) => {
      this.items = r.items;
      this.total = r.total;
    });
  }
  search(v) {
    this.q = v;
    this.page = 1;
    this.load();
  }
  go(p) {
    this.page = p;
    this.load();
  }
  note(m, ok = true) {
    this.msg = m;
    this.ok = ok;
    setTimeout(() => this.msg = "", 3500);
  }
  add() {
    this.http.post(`${API}/users`, this.f.getRawValue()).subscribe({ next: () => {
      this.note("User created");
      this.f.reset({ role: "staff" });
      this.load();
    }, error: (e) => this.note(e.error?.message || "Failed", false) });
  }
  toggle(u) {
    this.http.put(`${API}/users/${u._id}`, { isActive: !u.isActive }).subscribe({ next: () => this.load(), error: (e) => this.note(e.error?.message || "Failed", false) });
  }
  del(u) {
    if (confirm(`Deactivate ${u.name}?`))
      this.http.delete(`${API}/users/${u._id}`).subscribe({ next: () => {
        this.note("User deactivated");
        this.load();
      }, error: (e) => this.note(e.error?.message || "Failed", false) });
  }
  static {
    this.\u0275fac = function UsersComponent_Factory(t) {
      return new (t || _UsersComponent)(\u0275\u0275directiveInject(HttpClient), \u0275\u0275directiveInject(FormBuilder), \u0275\u0275directiveInject(AuthService));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _UsersComponent, selectors: [["app-users"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 44, vars: 7, consts: [[1, "d-flex", "justify-content-between", "mb-3"], ["placeholder", "Search...", 1, "form-control", "w-25", 3, "input"], [1, "alert", 3, "alert-success", "alert-danger"], [1, "card", "p-3", "mb-3", 3, "ngSubmit", "formGroup"], [1, "row", "g-2"], [1, "col-md-3"], ["placeholder", "Full name", "formControlName", "name", 1, "form-control"], [1, "col-md-2"], ["placeholder", "Username", "formControlName", "username", 1, "form-control"], ["type", "password", "placeholder", "Password (8+)", "formControlName", "password", 1, "form-control"], ["formControlName", "role", 1, "form-select"], [3, "value"], [1, "btn", "btn-primary", "w-100", 3, "disabled"], [1, "table", "table-hover", "bg-white"], [1, "d-flex", "justify-content-between"], [1, "btn", "btn-sm", "btn-light", 3, "click", "disabled"], [1, "alert"], [1, "badge"], [1, "text-end"], [1, "btn", "btn-sm", "btn-outline-warning", "me-1", 3, "click"], [1, "btn", "btn-sm", "btn-outline-danger"], [1, "btn", "btn-sm", "btn-outline-danger", 3, "click"], ["colspan", "5", 1, "text-center", "text-muted"]], template: function UsersComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "h4");
        \u0275\u0275text(2, "User Management");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(3, "input", 1);
        \u0275\u0275listener("input", function UsersComponent_Template_input_input_3_listener($event) {
          return ctx.search($event.target.value);
        });
        \u0275\u0275elementEnd()();
        \u0275\u0275template(4, UsersComponent_Conditional_4_Template, 2, 5, "div", 2);
        \u0275\u0275elementStart(5, "form", 3);
        \u0275\u0275listener("ngSubmit", function UsersComponent_Template_form_ngSubmit_5_listener() {
          return ctx.add();
        });
        \u0275\u0275elementStart(6, "div", 4)(7, "div", 5);
        \u0275\u0275element(8, "input", 6);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "div", 7);
        \u0275\u0275element(10, "input", 8);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(11, "div", 7);
        \u0275\u0275element(12, "input", 9);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "div", 5)(14, "select", 10);
        \u0275\u0275repeaterCreate(15, UsersComponent_For_16_Template, 2, 2, "option", 11, \u0275\u0275repeaterTrackByIdentity);
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(17, "div", 7)(18, "button", 12);
        \u0275\u0275text(19, "Add user");
        \u0275\u0275elementEnd()()()();
        \u0275\u0275elementStart(20, "table", 13)(21, "thead")(22, "tr")(23, "th");
        \u0275\u0275text(24, "Name");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(25, "th");
        \u0275\u0275text(26, "Username");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(27, "th");
        \u0275\u0275text(28, "Role");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(29, "th");
        \u0275\u0275text(30, "Status");
        \u0275\u0275elementEnd();
        \u0275\u0275element(31, "th");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(32, "tbody");
        \u0275\u0275repeaterCreate(33, UsersComponent_For_34_Template, 14, 11, "tr", null, _forTrack0, false, UsersComponent_ForEmpty_35_Template, 3, 0, "tr");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(36, "div", 14)(37, "span");
        \u0275\u0275text(38);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(39, "div")(40, "button", 15);
        \u0275\u0275listener("click", function UsersComponent_Template_button_click_40_listener() {
          return ctx.go(ctx.page - 1);
        });
        \u0275\u0275text(41, "Prev");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(42, "button", 15);
        \u0275\u0275listener("click", function UsersComponent_Template_button_click_42_listener() {
          return ctx.go(ctx.page + 1);
        });
        \u0275\u0275text(43, "Next");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(4);
        \u0275\u0275conditional(4, ctx.msg ? 4 : -1);
        \u0275\u0275advance();
        \u0275\u0275property("formGroup", ctx.f);
        \u0275\u0275advance(10);
        \u0275\u0275repeater(ctx.roles);
        \u0275\u0275advance(3);
        \u0275\u0275property("disabled", ctx.f.invalid);
        \u0275\u0275advance(15);
        \u0275\u0275repeater(ctx.items);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate1("Total: ", ctx.total, "");
        \u0275\u0275advance(2);
        \u0275\u0275property("disabled", ctx.page == 1);
        \u0275\u0275advance(2);
        \u0275\u0275property("disabled", ctx.page * 10 >= ctx.total);
      }
    }, dependencies: [ReactiveFormsModule, \u0275NgNoValidate, NgSelectOption, \u0275NgSelectMultipleOption, DefaultValueAccessor, SelectControlValueAccessor, NgControlStatus, NgControlStatusGroup, FormGroupDirective, FormControlName], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(UsersComponent, { className: "UsersComponent" });
})();
export {
  UsersComponent
};
//# sourceMappingURL=chunk-MOIFR26B.js.map
