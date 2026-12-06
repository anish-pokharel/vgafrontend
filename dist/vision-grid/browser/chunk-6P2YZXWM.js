import {
  API,
  DatePipe,
  HttpClient,
  ɵsetClassDebugInfo,
  ɵɵStandaloneFeature,
  ɵɵadvance,
  ɵɵdefineComponent,
  ɵɵdirectiveInject,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵlistener,
  ɵɵpipe,
  ɵɵpipeBind3,
  ɵɵproperty,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1
} from "./chunk-UY67WCJZ.js";

// src/app/pages/audit.component.ts
var _forTrack0 = ($index, $item) => $item._id;
function AuditComponent_For_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td");
    \u0275\u0275text(2);
    \u0275\u0275pipe(3, "date");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "td");
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "td");
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "td");
    \u0275\u0275text(9);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(10, "td");
    \u0275\u0275text(11);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const l_r1 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind3(3, 5, l_r1.createdAt, "medium", "+0545"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(l_r1.username);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(l_r1.action);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(l_r1.module);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(l_r1.ip);
  }
}
function AuditComponent_ForEmpty_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "tr")(1, "td", 4);
    \u0275\u0275text(2, "No activity yet");
    \u0275\u0275elementEnd()();
  }
}
var AuditComponent = class _AuditComponent {
  constructor(http) {
    this.http = http;
    this.items = [];
    this.total = 0;
    this.page = 1;
  }
  ngOnInit() {
    this.load();
  }
  load() {
    this.http.get(`${API}/audit-logs`, { params: { page: this.page } }).subscribe((r) => {
      this.items = r.items;
      this.total = r.total;
    });
  }
  go(p) {
    this.page = p;
    this.load();
  }
  static {
    this.\u0275fac = function AuditComponent_Factory(t) {
      return new (t || _AuditComponent)(\u0275\u0275directiveInject(HttpClient));
    };
  }
  static {
    this.\u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _AuditComponent, selectors: [["app-audit"]], standalone: true, features: [\u0275\u0275StandaloneFeature], decls: 27, vars: 4, consts: [[1, "mb-3"], [1, "table", "table-sm", "bg-white"], [1, "d-flex", "justify-content-between"], [1, "btn", "btn-sm", "btn-light", 3, "click", "disabled"], ["colspan", "5", 1, "text-center", "text-muted"]], template: function AuditComponent_Template(rf, ctx) {
      if (rf & 1) {
        \u0275\u0275elementStart(0, "h4", 0);
        \u0275\u0275text(1, "Audit Logs");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(2, "table", 1)(3, "thead")(4, "tr")(5, "th");
        \u0275\u0275text(6, "Time (Nepal)");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(7, "th");
        \u0275\u0275text(8, "User");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(9, "th");
        \u0275\u0275text(10, "Action");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(11, "th");
        \u0275\u0275text(12, "Module");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(13, "th");
        \u0275\u0275text(14, "IP");
        \u0275\u0275elementEnd()()();
        \u0275\u0275elementStart(15, "tbody");
        \u0275\u0275repeaterCreate(16, AuditComponent_For_17_Template, 12, 9, "tr", null, _forTrack0, false, AuditComponent_ForEmpty_18_Template, 3, 0, "tr");
        \u0275\u0275elementEnd()();
        \u0275\u0275elementStart(19, "div", 2)(20, "span");
        \u0275\u0275text(21);
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(22, "div")(23, "button", 3);
        \u0275\u0275listener("click", function AuditComponent_Template_button_click_23_listener() {
          return ctx.go(ctx.page - 1);
        });
        \u0275\u0275text(24, "Prev");
        \u0275\u0275elementEnd();
        \u0275\u0275elementStart(25, "button", 3);
        \u0275\u0275listener("click", function AuditComponent_Template_button_click_25_listener() {
          return ctx.go(ctx.page + 1);
        });
        \u0275\u0275text(26, "Next");
        \u0275\u0275elementEnd()()();
      }
      if (rf & 2) {
        \u0275\u0275advance(16);
        \u0275\u0275repeater(ctx.items);
        \u0275\u0275advance(5);
        \u0275\u0275textInterpolate1("Total: ", ctx.total, "");
        \u0275\u0275advance(2);
        \u0275\u0275property("disabled", ctx.page == 1);
        \u0275\u0275advance(2);
        \u0275\u0275property("disabled", ctx.page * 20 >= ctx.total);
      }
    }, dependencies: [DatePipe], encapsulation: 2 });
  }
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(AuditComponent, { className: "AuditComponent" });
})();
export {
  AuditComponent
};
//# sourceMappingURL=chunk-6P2YZXWM.js.map
