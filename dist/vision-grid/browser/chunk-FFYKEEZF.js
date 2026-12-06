import {
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet
} from "./chunk-RKLBOKBA.js";
import {
  AuthService,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵclassMap,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵnextContext,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate2
} from "./chunk-UY67WCJZ.js";

// src/app/pages/shell.component.ts
var _forTrack0 = ($index, $item) => $item.path;
function ShellComponent_For_5_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 8);
    \u0275\u0275element(1, "i");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const m_r1 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275property("routerLink", m_r1.path);
    \u0275\u0275advance();
    \u0275\u0275classMap("bi me-2 " + m_r1.icon);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(m_r1.label);
  }
}
function ShellComponent_For_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275template(0, ShellComponent_For_5_Conditional_0_Template, 3, 4, "a", 8);
  }
  if (rf & 2) {
    const m_r1 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(0, ctx_r1.auth.hasRole(m_r1.roles) ? 0 : -1);
  }
}
var ShellComponent = class _ShellComponent {
  constructor(auth, router) {
    this.auth = auth;
    this.router = router;
    this.menu = [
      { path: "/dashboard", label: "Dashboard", icon: "bi-speedometer2", roles: ["super_admin", "admin", "receptionist", "staff", "teacher"] },
      { path: "/users", label: "User Management", icon: "bi-people", roles: ["super_admin", "admin"] },
      { path: "/audit-logs", label: "Audit Logs", icon: "bi-shield-check", roles: ["super_admin"] }
    ];
  }
  logout() {
    this.auth.logout();
    this.router.navigate(["/login"]);
  }
  static {
    this.\u0275fac = function ShellComponent_Factory(t) {
      return new (t || _ShellComponent)(\u0275\u0275directiveInject(AuthService), \u0275\u0275directiveInject(Router));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _ShellComponent, selectors: [["app-shell"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 14, vars: 2, consts: [[1, "d-flex"], [1, "sidebar", "pt-3"], [1, "px-3", "mb-3"], [1, "flex-grow-1"], [1, "bg-white", "border-bottom", "px-4", "py-2", "d-flex", "justify-content-end", "align-items-center", "gap-3"], [1, "text-muted"], [1, "btn", "btn-sm", "btn-outline-secondary", 3, "click"], [1, "p-4"], ["routerLinkActive", "active", 3, "routerLink"]], template: function ShellComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "div", 0)(1, "nav", 1)(2, "h6", 2);
        \u0275\u0275text(3, "VISION GRID ACADEMY");
        \u0275\u0275elementEnd();
        \u0275\u0275repeaterCreate(4, ShellComponent_For_5_Template, 1, 1, null, null, _forTrack0);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(6, "div", 3)(7, "div", 4)(8, "span", 5);
        \u0275\u0275text(9);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(10, "button", 6);
        \u0275\u0275listener("click", function ShellComponent_Template_button_click_10_listener() {
          return ctx.logout();
        });
        \u0275\u0275text(11, "Logout");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(12, "div", 7);
        \u0275\u0275element(13, "router-outlet");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        let tmp_1_0;
        \u0275\u0275advance(4);
        \u0275\u0275repeater(ctx.menu);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate2("", (tmp_1_0 = ctx.auth.user()) == null ? null : tmp_1_0.name, " (", (tmp_1_0 = ctx.auth.user()) == null ? null : tmp_1_0.role, ")");
      }
    }, dependencies: [RouterOutlet, RouterLink, RouterLinkActive], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(ShellComponent, { className: "ShellComponent" });
})();
export {
  ShellComponent
};
//# sourceMappingURL=chunk-FFYKEEZF.js.map
