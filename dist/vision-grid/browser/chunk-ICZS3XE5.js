import {
  API,
  HttpClient,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵconditional,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵnextContext,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵtemplate,
  ɵɵtext,
  ɵɵtextInterpolate
} from "./chunk-UY67WCJZ.js";

// src/app/pages/dashboard.component.ts
var _forTrack0 = ($index, $item) => $item._id;
function DashboardComponent_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 1);
  }
}
function DashboardComponent_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 2);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r0.err);
  }
}
function DashboardComponent_Conditional_4_For_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 4)(1, "div", 5)(2, "small", 6);
    \u0275\u0275text(3);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "h2");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const r_r2 = ctx.$implicit;
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(r_r2._id);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(r_r2.count);
  }
}
function DashboardComponent_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "div", 4)(2, "div", 5)(3, "small", 6);
    \u0275\u0275text(4, "Total users");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h2");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(7, "div", 4)(8, "div", 5)(9, "small", 6);
    \u0275\u0275text(10, "Active users");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "h2");
    \u0275\u0275text(12);
    \u0275\u0275elementEnd()()();
    \u0275\u0275repeaterCreate(13, DashboardComponent_Conditional_4_For_14_Template, 6, 2, "div", 4, _forTrack0);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "p", 7);
    \u0275\u0275text(16, "Student, lead, call, attendance and fee widgets are added in later phases.");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r0 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r0.d.totalUsers);
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r0.d.activeUsers);
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r0.d.byRole);
  }
}
var DashboardComponent = class _DashboardComponent {
  constructor(http) {
    this.http = http;
    this.d = {};
    this.loading = true;
    this.err = "";
  }
  ngOnInit() {
    this.http.get(`${API}/dashboard/summary`).subscribe({ next: (r) => {
      this.d = r;
      this.loading = false;
    }, error: (e) => {
      this.err = e.error?.message || "Failed to load";
      this.loading = false;
    } });
  }
  static {
    this.\u0275fac = function DashboardComponent_Factory(t) {
      return new (t || _DashboardComponent)(\u0275\u0275directiveInject(HttpClient));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DashboardComponent, selectors: [["app-dashboard"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 5, vars: 1, consts: [[1, "mb-3"], [1, "spinner-border"], [1, "alert", "alert-danger"], [1, "row", "g-3"], [1, "col-md-4"], [1, "card", "p-3"], [1, "text-muted"], [1, "text-muted", "mt-4"]], template: function DashboardComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "h4", 0);
        \u0275\u0275text(1, "Dashboard");
        \u0275\u0275elementEnd();
        \u0275\u0275template(2, DashboardComponent_Conditional_2_Template, 1, 0, "div", 1)(3, DashboardComponent_Conditional_3_Template, 2, 1)(4, DashboardComponent_Conditional_4_Template, 17, 2);
      }
      if (rf & 2) {
        \u0275\u0275advance(2);
        \u0275\u0275conditional(2, ctx.loading ? 2 : ctx.err ? 3 : 4);
      }
    }, encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DashboardComponent, { className: "DashboardComponent" });
})();
export {
  DashboardComponent
};
//# sourceMappingURL=chunk-ICZS3XE5.js.map
