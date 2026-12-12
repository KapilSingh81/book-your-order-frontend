import {
  DishCard,
  takeUntilDestroyed
} from "./chunk-LPWLJ3JQ.js";
import {
  PwaService
} from "./chunk-OUWKJ75M.js";
import {
  SoundService,
  provideServiceWorker
} from "./chunk-C3VQB6PZ.js";
import {
  GuestService,
  OrderService
} from "./chunk-RULYDL4B.js";
import {
  CartService
} from "./chunk-RISJK3LQ.js";
import {
  NotificationService,
  provideToastr
} from "./chunk-55K2STA3.js";
import {
  MenuService
} from "./chunk-2AZBANIH.js";
import {
  ANIMATION_MODULE_TYPE,
  ActivatedRoute,
  BrowserModule,
  Component,
  CurrencyPipe,
  DOCUMENT,
  DestroyRef,
  DomRendererFactory2,
  HostListener,
  HttpInterceptorService,
  Inject,
  Injectable,
  Input,
  NavigationEnd,
  NgModule,
  NgZone,
  PreloadAllModules,
  RendererFactory2,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
  RuntimeError,
  ViewChild,
  bootstrapApplication,
  computed,
  effect,
  filter,
  inject,
  input,
  isDevMode,
  performanceMarkFeature,
  provideBrowserGlobalErrorListeners,
  provideHttpClient,
  provideRouter,
  setClassMetadata,
  signal,
  untracked,
  viewChild,
  withInMemoryScrolling,
  withInterceptors,
  withPreloading,
  ɵsetClassDebugInfo,
  ɵɵadvance,
  ɵɵattribute,
  ɵɵclassMap,
  ɵɵclassProp,
  ɵɵconditional,
  ɵɵconditionalCreate,
  ɵɵdefineComponent,
  ɵɵdefineInjectable,
  ɵɵdefineInjector,
  ɵɵdefineNgModule,
  ɵɵdomElement,
  ɵɵdomElementEnd,
  ɵɵdomElementStart,
  ɵɵdomListener,
  ɵɵelement,
  ɵɵelementEnd,
  ɵɵelementStart,
  ɵɵgetCurrentView,
  ɵɵinject,
  ɵɵinterpolate1,
  ɵɵlistener,
  ɵɵnamespaceHTML,
  ɵɵnamespaceSVG,
  ɵɵnextContext,
  ɵɵpipe,
  ɵɵpipeBind4,
  ɵɵproperty,
  ɵɵpureFunction0,
  ɵɵpureFunction1,
  ɵɵqueryAdvance,
  ɵɵrepeater,
  ɵɵrepeaterCreate,
  ɵɵrepeaterTrackByIdentity,
  ɵɵrepeaterTrackByIndex,
  ɵɵresetView,
  ɵɵresolveDocument,
  ɵɵresolveWindow,
  ɵɵrestoreView,
  ɵɵsanitizeUrl,
  ɵɵstyleProp,
  ɵɵtext,
  ɵɵtextInterpolate,
  ɵɵtextInterpolate1,
  ɵɵtextInterpolate2,
  ɵɵtextInterpolate4,
  ɵɵviewQuerySignal
} from "./chunk-5QXLLTL3.js";
import {
  __objRest,
  __spreadProps,
  __spreadValues
} from "./chunk-FDMHZOCR.js";

// node_modules/@angular/animations/fesm2022/_private_export-chunk.mjs
/**
 * @license Angular v21.2.25
 * (c) 2010-2026 Google LLC. https://angular.dev/
 * License: MIT
 */
var AnimationMetadataType;
(function(AnimationMetadataType2) {
  AnimationMetadataType2[AnimationMetadataType2["State"] = 0] = "State";
  AnimationMetadataType2[AnimationMetadataType2["Transition"] = 1] = "Transition";
  AnimationMetadataType2[AnimationMetadataType2["Sequence"] = 2] = "Sequence";
  AnimationMetadataType2[AnimationMetadataType2["Group"] = 3] = "Group";
  AnimationMetadataType2[AnimationMetadataType2["Animate"] = 4] = "Animate";
  AnimationMetadataType2[AnimationMetadataType2["Keyframes"] = 5] = "Keyframes";
  AnimationMetadataType2[AnimationMetadataType2["Style"] = 6] = "Style";
  AnimationMetadataType2[AnimationMetadataType2["Trigger"] = 7] = "Trigger";
  AnimationMetadataType2[AnimationMetadataType2["Reference"] = 8] = "Reference";
  AnimationMetadataType2[AnimationMetadataType2["AnimateChild"] = 9] = "AnimateChild";
  AnimationMetadataType2[AnimationMetadataType2["AnimateRef"] = 10] = "AnimateRef";
  AnimationMetadataType2[AnimationMetadataType2["Query"] = 11] = "Query";
  AnimationMetadataType2[AnimationMetadataType2["Stagger"] = 12] = "Stagger";
})(AnimationMetadataType || (AnimationMetadataType = {}));
var AUTO_STYLE = "*";
function sequence(steps, options = null) {
  return {
    type: AnimationMetadataType.Sequence,
    steps,
    options
  };
}
function style(tokens) {
  return {
    type: AnimationMetadataType.Style,
    styles: tokens,
    offset: null
  };
}
var NoopAnimationPlayer = class {
  _onDoneFns = [];
  _onStartFns = [];
  _onDestroyFns = [];
  _originalOnDoneFns = [];
  _originalOnStartFns = [];
  _started = false;
  _destroyed = false;
  _finished = false;
  _position = 0;
  parentPlayer = null;
  totalTime;
  constructor(duration = 0, delay = 0) {
    this.totalTime = duration + delay;
  }
  _onFinish() {
    if (!this._finished) {
      this._finished = true;
      this._onDoneFns.forEach((fn) => fn());
      this._onDoneFns = [];
    }
  }
  onStart(fn) {
    this._originalOnStartFns.push(fn);
    this._onStartFns.push(fn);
  }
  onDone(fn) {
    this._originalOnDoneFns.push(fn);
    this._onDoneFns.push(fn);
  }
  onDestroy(fn) {
    this._onDestroyFns.push(fn);
  }
  hasStarted() {
    return this._started;
  }
  init() {
  }
  play() {
    if (!this.hasStarted()) {
      this._onStart();
      this.triggerMicrotask();
    }
    this._started = true;
  }
  triggerMicrotask() {
    queueMicrotask(() => this._onFinish());
  }
  _onStart() {
    this._onStartFns.forEach((fn) => fn());
    this._onStartFns = [];
  }
  pause() {
  }
  restart() {
  }
  finish() {
    this._onFinish();
  }
  destroy() {
    if (!this._destroyed) {
      this._destroyed = true;
      if (!this.hasStarted()) {
        this._onStart();
      }
      this.finish();
      this._onDestroyFns.forEach((fn) => fn());
      this._onDestroyFns = [];
    }
  }
  reset() {
    this._started = false;
    this._finished = false;
    this._onStartFns = this._originalOnStartFns;
    this._onDoneFns = this._originalOnDoneFns;
  }
  setPosition(position) {
    this._position = this.totalTime ? position * this.totalTime : 1;
  }
  getPosition() {
    return this.totalTime ? this._position / this.totalTime : 1;
  }
  triggerCallback(phaseName) {
    const methods = phaseName == "start" ? this._onStartFns : this._onDoneFns;
    methods.forEach((fn) => fn());
    methods.length = 0;
  }
};
var AnimationGroupPlayer = class {
  _onDoneFns = [];
  _onStartFns = [];
  _finished = false;
  _started = false;
  _destroyed = false;
  _onDestroyFns = [];
  parentPlayer = null;
  totalTime = 0;
  players;
  constructor(_players) {
    this.players = _players;
    let doneCount = 0;
    let destroyCount = 0;
    let startCount = 0;
    const total = this.players.length;
    if (total == 0) {
      queueMicrotask(() => this._onFinish());
    } else {
      this.players.forEach((player) => {
        player.onDone(() => {
          if (++doneCount == total) {
            this._onFinish();
          }
        });
        player.onDestroy(() => {
          if (++destroyCount == total) {
            this._onDestroy();
          }
        });
        player.onStart(() => {
          if (++startCount == total) {
            this._onStart();
          }
        });
      });
    }
    this.totalTime = this.players.reduce((time, player) => Math.max(time, player.totalTime), 0);
  }
  _onFinish() {
    if (!this._finished) {
      this._finished = true;
      this._onDoneFns.forEach((fn) => fn());
      this._onDoneFns = [];
    }
  }
  init() {
    this.players.forEach((player) => player.init());
  }
  onStart(fn) {
    this._onStartFns.push(fn);
  }
  _onStart() {
    if (!this.hasStarted()) {
      this._started = true;
      this._onStartFns.forEach((fn) => fn());
      this._onStartFns = [];
    }
  }
  onDone(fn) {
    this._onDoneFns.push(fn);
  }
  onDestroy(fn) {
    this._onDestroyFns.push(fn);
  }
  hasStarted() {
    return this._started;
  }
  play() {
    if (!this.parentPlayer) {
      this.init();
    }
    this._onStart();
    this.players.forEach((player) => player.play());
  }
  pause() {
    this.players.forEach((player) => player.pause());
  }
  restart() {
    this.players.forEach((player) => player.restart());
  }
  finish() {
    this._onFinish();
    this.players.forEach((player) => player.finish());
  }
  destroy() {
    this._onDestroy();
  }
  _onDestroy() {
    if (!this._destroyed) {
      this._destroyed = true;
      this._onFinish();
      this.players.forEach((player) => player.destroy());
      this._onDestroyFns.forEach((fn) => fn());
      this._onDestroyFns = [];
    }
  }
  reset() {
    this.players.forEach((player) => player.reset());
    this._destroyed = false;
    this._finished = false;
    this._started = false;
  }
  setPosition(p) {
    const timeAtPosition = p * this.totalTime;
    this.players.forEach((player) => {
      const position = player.totalTime ? Math.min(1, timeAtPosition / player.totalTime) : 1;
      player.setPosition(position);
    });
  }
  getPosition() {
    const longestPlayer = this.players.reduce((longestSoFar, player) => {
      const newPlayerIsLongest = longestSoFar === null || player.totalTime > longestSoFar.totalTime;
      return newPlayerIsLongest ? player : longestSoFar;
    }, null);
    return longestPlayer != null ? longestPlayer.getPosition() : 0;
  }
  beforeDestroy() {
    this.players.forEach((player) => {
      if (player.beforeDestroy) {
        player.beforeDestroy();
      }
    });
  }
  triggerCallback(phaseName) {
    const methods = phaseName == "start" ? this._onStartFns : this._onDoneFns;
    methods.forEach((fn) => fn());
    methods.length = 0;
  }
};
var \u0275PRE_STYLE = "!";

// node_modules/@angular/animations/fesm2022/_util-chunk.mjs
/**
 * @license Angular v21.2.25
 * (c) 2010-2026 Google LLC. https://angular.dev/
 * License: MIT
 */
var LINE_START = "\n - ";
function invalidTimingValue(exp) {
  return new RuntimeError(3e3, ngDevMode && `The provided timing value "${exp}" is invalid.`);
}
function negativeStepValue() {
  return new RuntimeError(3100, ngDevMode && "Duration values below 0 are not allowed for this animation step.");
}
function negativeDelayValue() {
  return new RuntimeError(3101, ngDevMode && "Delay values below 0 are not allowed for this animation step.");
}
function invalidStyleParams(varName) {
  return new RuntimeError(3001, ngDevMode && `Unable to resolve the local animation param ${varName} in the given list of values`);
}
function invalidParamValue(varName) {
  return new RuntimeError(3003, ngDevMode && `Please provide a value for the animation param ${varName}`);
}
function invalidNodeType(nodeType) {
  return new RuntimeError(3004, ngDevMode && `Unable to resolve animation metadata node #${nodeType}`);
}
function invalidCssUnitValue(userProvidedProperty, value) {
  return new RuntimeError(3005, ngDevMode && `Please provide a CSS unit value for ${userProvidedProperty}:${value}`);
}
function invalidTrigger() {
  return new RuntimeError(3006, ngDevMode && "animation triggers cannot be prefixed with an `@` sign (e.g. trigger('@foo', [...]))");
}
function invalidDefinition() {
  return new RuntimeError(3007, ngDevMode && "only state() and transition() definitions can sit inside of a trigger()");
}
function invalidState(metadataName, missingSubs) {
  return new RuntimeError(3008, ngDevMode && `state("${metadataName}", ...) must define default values for all the following style substitutions: ${missingSubs.join(", ")}`);
}
function invalidStyleValue(value) {
  return new RuntimeError(3002, ngDevMode && `The provided style string value ${value} is not allowed.`);
}
function invalidParallelAnimation(prop, firstStart, firstEnd, secondStart, secondEnd) {
  return new RuntimeError(3010, ngDevMode && `The CSS property "${prop}" that exists between the times of "${firstStart}ms" and "${firstEnd}ms" is also being animated in a parallel animation between the times of "${secondStart}ms" and "${secondEnd}ms"`);
}
function invalidKeyframes() {
  return new RuntimeError(3011, ngDevMode && `keyframes() must be placed inside of a call to animate()`);
}
function invalidOffset() {
  return new RuntimeError(3012, ngDevMode && `Please ensure that all keyframe offsets are between 0 and 1`);
}
function keyframeOffsetsOutOfOrder() {
  return new RuntimeError(3200, ngDevMode && `Please ensure that all keyframe offsets are in order`);
}
function keyframesMissingOffsets() {
  return new RuntimeError(3202, ngDevMode && `Not all style() steps within the declared keyframes() contain offsets`);
}
function invalidStagger() {
  return new RuntimeError(3013, ngDevMode && `stagger() can only be used inside of query()`);
}
function invalidQuery(selector) {
  return new RuntimeError(3014, ngDevMode && `\`query("${selector}")\` returned zero elements. (Use \`query("${selector}", { optional: true })\` if you wish to allow this.)`);
}
function invalidExpression(expr) {
  return new RuntimeError(3015, ngDevMode && `The provided transition expression "${expr}" is not supported`);
}
function invalidTransitionAlias(alias) {
  return new RuntimeError(3016, ngDevMode && `The transition alias value "${alias}" is not supported`);
}
function triggerBuildFailed(name, errors) {
  return new RuntimeError(3404, ngDevMode && `The animation trigger "${name}" has failed to build due to the following errors:
 - ${errors.map((err) => err.message).join("\n - ")}`);
}
function animationFailed(errors) {
  return new RuntimeError(3502, ngDevMode && `Unable to animate due to the following errors:${LINE_START}${errors.map((err) => err.message).join(LINE_START)}`);
}
function registerFailed(errors) {
  return new RuntimeError(3503, ngDevMode && `Unable to build the animation due to the following errors: ${errors.map((err) => err.message).join("\n")}`);
}
function missingOrDestroyedAnimation() {
  return new RuntimeError(3300, ngDevMode && "The requested animation doesn't exist or has already been destroyed");
}
function createAnimationFailed(errors) {
  return new RuntimeError(3504, ngDevMode && `Unable to create the animation due to the following errors:${errors.map((err) => err.message).join("\n")}`);
}
function missingPlayer(id) {
  return new RuntimeError(3301, ngDevMode && `Unable to find the timeline player referenced by ${id}`);
}
function missingTrigger(phase, name) {
  return new RuntimeError(3302, ngDevMode && `Unable to listen on the animation trigger event "${phase}" because the animation trigger "${name}" doesn't exist!`);
}
function missingEvent(name) {
  return new RuntimeError(3303, ngDevMode && `Unable to listen on the animation trigger "${name}" because the provided event is undefined!`);
}
function unsupportedTriggerEvent(phase, name) {
  return new RuntimeError(3400, ngDevMode && `The provided animation trigger event "${phase}" for the animation trigger "${name}" is not supported!`);
}
function unregisteredTrigger(name) {
  return new RuntimeError(3401, ngDevMode && `The provided animation trigger "${name}" has not been registered!`);
}
function triggerTransitionsFailed(errors) {
  return new RuntimeError(3402, ngDevMode && `Unable to process animations due to the following failed trigger transitions
 ${errors.map((err) => err.message).join("\n")}`);
}
function transitionFailed(name, errors) {
  return new RuntimeError(3505, ngDevMode && `@${name} has failed due to:
 ${errors.map((err) => err.message).join("\n- ")}`);
}
var ANIMATABLE_PROP_SET = /* @__PURE__ */ new Set(["-moz-outline-radius", "-moz-outline-radius-bottomleft", "-moz-outline-radius-bottomright", "-moz-outline-radius-topleft", "-moz-outline-radius-topright", "-ms-grid-columns", "-ms-grid-rows", "-webkit-line-clamp", "-webkit-text-fill-color", "-webkit-text-stroke", "-webkit-text-stroke-color", "accent-color", "all", "backdrop-filter", "background", "background-color", "background-position", "background-size", "block-size", "border", "border-block-end", "border-block-end-color", "border-block-end-width", "border-block-start", "border-block-start-color", "border-block-start-width", "border-bottom", "border-bottom-color", "border-bottom-left-radius", "border-bottom-right-radius", "border-bottom-width", "border-color", "border-end-end-radius", "border-end-start-radius", "border-image-outset", "border-image-slice", "border-image-width", "border-inline-end", "border-inline-end-color", "border-inline-end-width", "border-inline-start", "border-inline-start-color", "border-inline-start-width", "border-left", "border-left-color", "border-left-width", "border-radius", "border-right", "border-right-color", "border-right-width", "border-start-end-radius", "border-start-start-radius", "border-top", "border-top-color", "border-top-left-radius", "border-top-right-radius", "border-top-width", "border-width", "bottom", "box-shadow", "caret-color", "clip", "clip-path", "color", "column-count", "column-gap", "column-rule", "column-rule-color", "column-rule-width", "column-width", "columns", "filter", "flex", "flex-basis", "flex-grow", "flex-shrink", "font", "font-size", "font-size-adjust", "font-stretch", "font-variation-settings", "font-weight", "gap", "grid-column-gap", "grid-gap", "grid-row-gap", "grid-template-columns", "grid-template-rows", "height", "inline-size", "input-security", "inset", "inset-block", "inset-block-end", "inset-block-start", "inset-inline", "inset-inline-end", "inset-inline-start", "left", "letter-spacing", "line-clamp", "line-height", "margin", "margin-block-end", "margin-block-start", "margin-bottom", "margin-inline-end", "margin-inline-start", "margin-left", "margin-right", "margin-top", "mask", "mask-border", "mask-position", "mask-size", "max-block-size", "max-height", "max-inline-size", "max-lines", "max-width", "min-block-size", "min-height", "min-inline-size", "min-width", "object-position", "offset", "offset-anchor", "offset-distance", "offset-path", "offset-position", "offset-rotate", "opacity", "order", "outline", "outline-color", "outline-offset", "outline-width", "padding", "padding-block-end", "padding-block-start", "padding-bottom", "padding-inline-end", "padding-inline-start", "padding-left", "padding-right", "padding-top", "perspective", "perspective-origin", "right", "rotate", "row-gap", "scale", "scroll-margin", "scroll-margin-block", "scroll-margin-block-end", "scroll-margin-block-start", "scroll-margin-bottom", "scroll-margin-inline", "scroll-margin-inline-end", "scroll-margin-inline-start", "scroll-margin-left", "scroll-margin-right", "scroll-margin-top", "scroll-padding", "scroll-padding-block", "scroll-padding-block-end", "scroll-padding-block-start", "scroll-padding-bottom", "scroll-padding-inline", "scroll-padding-inline-end", "scroll-padding-inline-start", "scroll-padding-left", "scroll-padding-right", "scroll-padding-top", "scroll-snap-coordinate", "scroll-snap-destination", "scrollbar-color", "shape-image-threshold", "shape-margin", "shape-outside", "tab-size", "text-decoration", "text-decoration-color", "text-decoration-thickness", "text-emphasis", "text-emphasis-color", "text-indent", "text-shadow", "text-underline-offset", "top", "transform", "transform-origin", "translate", "vertical-align", "visibility", "width", "word-spacing", "z-index", "zoom"]);
function optimizeGroupPlayer(players) {
  switch (players.length) {
    case 0:
      return new NoopAnimationPlayer();
    case 1:
      return players[0];
    default:
      return new AnimationGroupPlayer(players);
  }
}
function normalizeKeyframes$1(normalizer, keyframes, preStyles = /* @__PURE__ */ new Map(), postStyles = /* @__PURE__ */ new Map()) {
  const errors = [];
  const normalizedKeyframes = [];
  let previousOffset = -1;
  let previousKeyframe = null;
  keyframes.forEach((kf) => {
    const offset = kf.get("offset");
    const isSameOffset = offset == previousOffset;
    const normalizedKeyframe = isSameOffset && previousKeyframe || /* @__PURE__ */ new Map();
    kf.forEach((val, prop) => {
      let normalizedProp = prop;
      let normalizedValue = val;
      if (prop !== "offset") {
        normalizedProp = normalizer.normalizePropertyName(normalizedProp, errors);
        switch (normalizedValue) {
          case \u0275PRE_STYLE:
            normalizedValue = preStyles.get(prop);
            break;
          case AUTO_STYLE:
            normalizedValue = postStyles.get(prop);
            break;
          default:
            normalizedValue = normalizer.normalizeStyleValue(prop, normalizedProp, normalizedValue, errors);
            break;
        }
      }
      normalizedKeyframe.set(normalizedProp, normalizedValue);
    });
    if (!isSameOffset) {
      normalizedKeyframes.push(normalizedKeyframe);
    }
    previousKeyframe = normalizedKeyframe;
    previousOffset = offset;
  });
  if (errors.length) {
    throw animationFailed(errors);
  }
  return normalizedKeyframes;
}
function listenOnPlayer(player, eventName, event, callback) {
  switch (eventName) {
    case "start":
      player.onStart(() => callback(event && copyAnimationEvent(event, "start", player)));
      break;
    case "done":
      player.onDone(() => callback(event && copyAnimationEvent(event, "done", player)));
      break;
    case "destroy":
      player.onDestroy(() => callback(event && copyAnimationEvent(event, "destroy", player)));
      break;
  }
}
function copyAnimationEvent(e, phaseName, player) {
  const totalTime = player.totalTime;
  const disabled = player.disabled ? true : false;
  const event = makeAnimationEvent(e.element, e.triggerName, e.fromState, e.toState, phaseName || e.phaseName, totalTime == void 0 ? e.totalTime : totalTime, disabled);
  const data = e["_data"];
  if (data != null) {
    event["_data"] = data;
  }
  return event;
}
function makeAnimationEvent(element, triggerName, fromState, toState, phaseName = "", totalTime = 0, disabled) {
  return {
    element,
    triggerName,
    fromState,
    toState,
    phaseName,
    totalTime,
    disabled: !!disabled
  };
}
function getOrSetDefaultValue(map, key, defaultValue) {
  let value = map.get(key);
  if (!value) {
    map.set(key, value = defaultValue);
  }
  return value;
}
function parseTimelineCommand(command) {
  const separatorPos = command.indexOf(":");
  const id = command.substring(1, separatorPos);
  const action = command.slice(separatorPos + 1);
  return [id, action];
}
var documentElement = /* @__PURE__ */ (() => typeof document === "undefined" ? null : document.documentElement)();
function getParentElement(element) {
  const parent = element.parentNode || element.host || null;
  if (parent === documentElement) {
    return null;
  }
  return parent;
}
function containsVendorPrefix(prop) {
  return prop.substring(1, 6) == "ebkit";
}
var _CACHED_BODY = null;
var _IS_WEBKIT = false;
function validateStyleProperty(prop) {
  if (!_CACHED_BODY) {
    _CACHED_BODY = getBodyNode() || {};
    _IS_WEBKIT = _CACHED_BODY.style ? "WebkitAppearance" in _CACHED_BODY.style : false;
  }
  let result = true;
  if (_CACHED_BODY.style && !containsVendorPrefix(prop)) {
    result = prop in _CACHED_BODY.style;
    if (!result && _IS_WEBKIT) {
      const camelProp = "Webkit" + prop.charAt(0).toUpperCase() + prop.slice(1);
      result = camelProp in _CACHED_BODY.style;
    }
  }
  return result;
}
function validateWebAnimatableStyleProperty(prop) {
  return ANIMATABLE_PROP_SET.has(prop);
}
function getBodyNode() {
  if (typeof document != "undefined") {
    return document.body;
  }
  return null;
}
function containsElement(elm1, elm2) {
  while (elm2) {
    if (elm2 === elm1) {
      return true;
    }
    elm2 = getParentElement(elm2);
  }
  return false;
}
function invokeQuery(element, selector, multi) {
  if (multi) {
    return Array.from(element.querySelectorAll(selector));
  }
  const elem = element.querySelector(selector);
  return elem ? [elem] : [];
}
var ONE_SECOND = 1e3;
var SUBSTITUTION_EXPR_START = "{{";
var SUBSTITUTION_EXPR_END = "}}";
var ENTER_CLASSNAME = "ng-enter";
var LEAVE_CLASSNAME = "ng-leave";
var NG_TRIGGER_CLASSNAME = "ng-trigger";
var NG_TRIGGER_SELECTOR = ".ng-trigger";
var NG_ANIMATING_CLASSNAME = "ng-animating";
var NG_ANIMATING_SELECTOR = ".ng-animating";
function resolveTimingValue(value) {
  if (typeof value == "number") return value;
  const matches = value.match(/^(-?[\.\d]+)(m?s)/);
  if (!matches || matches.length < 2) return 0;
  return _convertTimeValueToMS(parseFloat(matches[1]), matches[2]);
}
function _convertTimeValueToMS(value, unit) {
  switch (unit) {
    case "s":
      return value * ONE_SECOND;
    default:
      return value;
  }
}
function resolveTiming(timings, errors, allowNegativeValues) {
  return timings.hasOwnProperty("duration") ? timings : parseTimeExpression(timings, errors, allowNegativeValues);
}
var PARSE_TIME_EXPRESSION_REGEX = /^(-?[\.\d]+)(m?s)(?:\s+(-?[\.\d]+)(m?s))?(?:\s+([-a-z]+(?:\(.+?\))?))?$/i;
function parseTimeExpression(exp, errors, allowNegativeValues) {
  let duration;
  let delay = 0;
  let easing = "";
  if (typeof exp === "string") {
    const matches = exp.match(PARSE_TIME_EXPRESSION_REGEX);
    if (matches === null) {
      errors.push(invalidTimingValue(exp));
      return {
        duration: 0,
        delay: 0,
        easing: ""
      };
    }
    duration = _convertTimeValueToMS(parseFloat(matches[1]), matches[2]);
    const delayMatch = matches[3];
    if (delayMatch != null) {
      delay = _convertTimeValueToMS(parseFloat(delayMatch), matches[4]);
    }
    const easingVal = matches[5];
    if (easingVal) {
      easing = easingVal;
    }
  } else {
    duration = exp;
  }
  if (!allowNegativeValues) {
    let containsErrors = false;
    let startIndex = errors.length;
    if (duration < 0) {
      errors.push(negativeStepValue());
      containsErrors = true;
    }
    if (delay < 0) {
      errors.push(negativeDelayValue());
      containsErrors = true;
    }
    if (containsErrors) {
      errors.splice(startIndex, 0, invalidTimingValue(exp));
    }
  }
  return {
    duration,
    delay,
    easing
  };
}
function normalizeKeyframes(keyframes) {
  if (!keyframes.length) {
    return [];
  }
  if (keyframes[0] instanceof Map) {
    return keyframes;
  }
  return keyframes.map((kf) => new Map(Object.entries(kf)));
}
function setStyles(element, styles, formerStyles) {
  styles.forEach((val, prop) => {
    const camelProp = dashCaseToCamelCase(prop);
    if (formerStyles && !formerStyles.has(prop)) {
      formerStyles.set(prop, element.style[camelProp]);
    }
    element.style[camelProp] = val;
  });
}
function eraseStyles(element, styles) {
  styles.forEach((_, prop) => {
    const camelProp = dashCaseToCamelCase(prop);
    element.style[camelProp] = "";
  });
}
function normalizeAnimationEntry(steps) {
  if (Array.isArray(steps)) {
    if (steps.length == 1) return steps[0];
    return sequence(steps);
  }
  return steps;
}
function validateStyleParams(value, options, errors) {
  const params = options.params || {};
  const matches = extractStyleParams(value);
  if (matches.length) {
    matches.forEach((varName) => {
      if (!params.hasOwnProperty(varName)) {
        errors.push(invalidStyleParams(varName));
      }
    });
  }
}
var PARAM_REGEX = /* @__PURE__ */ new RegExp(`${SUBSTITUTION_EXPR_START}\\s*(.+?)\\s*${SUBSTITUTION_EXPR_END}`, "g");
function extractStyleParams(value) {
  let params = [];
  if (typeof value === "string") {
    let match;
    while (match = PARAM_REGEX.exec(value)) {
      params.push(match[1]);
    }
    PARAM_REGEX.lastIndex = 0;
  }
  return params;
}
function interpolateParams(value, params, errors) {
  const original = `${value}`;
  const str = original.replace(PARAM_REGEX, (_, varName) => {
    let localVal = params[varName];
    if (localVal == null) {
      errors.push(invalidParamValue(varName));
      localVal = "";
    }
    return localVal.toString();
  });
  return str == original ? value : str;
}
var DASH_CASE_REGEXP = /-+([a-z0-9])/g;
function dashCaseToCamelCase(input2) {
  return input2.replace(DASH_CASE_REGEXP, (...m) => m[1].toUpperCase());
}
function camelCaseToDashCase(input2) {
  return input2.replace(/([a-z])([A-Z])/g, "$1-$2").toLowerCase();
}
function allowPreviousPlayerStylesMerge(duration, delay) {
  return duration === 0 || delay === 0;
}
function balancePreviousStylesIntoKeyframes(element, keyframes, previousStyles) {
  if (previousStyles.size && keyframes.length) {
    let startingKeyframe = keyframes[0];
    let missingStyleProps = [];
    previousStyles.forEach((val, prop) => {
      if (!startingKeyframe.has(prop)) {
        missingStyleProps.push(prop);
      }
      startingKeyframe.set(prop, val);
    });
    if (missingStyleProps.length) {
      for (let i = 1; i < keyframes.length; i++) {
        let kf = keyframes[i];
        missingStyleProps.forEach((prop) => kf.set(prop, computeStyle(element, prop)));
      }
    }
  }
  return keyframes;
}
function visitDslNode(visitor, node, context) {
  switch (node.type) {
    case AnimationMetadataType.Trigger:
      return visitor.visitTrigger(node, context);
    case AnimationMetadataType.State:
      return visitor.visitState(node, context);
    case AnimationMetadataType.Transition:
      return visitor.visitTransition(node, context);
    case AnimationMetadataType.Sequence:
      return visitor.visitSequence(node, context);
    case AnimationMetadataType.Group:
      return visitor.visitGroup(node, context);
    case AnimationMetadataType.Animate:
      return visitor.visitAnimate(node, context);
    case AnimationMetadataType.Keyframes:
      return visitor.visitKeyframes(node, context);
    case AnimationMetadataType.Style:
      return visitor.visitStyle(node, context);
    case AnimationMetadataType.Reference:
      return visitor.visitReference(node, context);
    case AnimationMetadataType.AnimateChild:
      return visitor.visitAnimateChild(node, context);
    case AnimationMetadataType.AnimateRef:
      return visitor.visitAnimateRef(node, context);
    case AnimationMetadataType.Query:
      return visitor.visitQuery(node, context);
    case AnimationMetadataType.Stagger:
      return visitor.visitStagger(node, context);
    default:
      throw invalidNodeType(node.type);
  }
}
function computeStyle(element, prop) {
  return window.getComputedStyle(element)[prop];
}

// node_modules/@angular/animations/fesm2022/browser.mjs
/**
 * @license Angular v21.2.25
 * (c) 2010-2026 Google LLC. https://angular.dev/
 * License: MIT
 */
var NoopAnimationDriver = class _NoopAnimationDriver {
  validateStyleProperty(prop) {
    return validateStyleProperty(prop);
  }
  containsElement(elm1, elm2) {
    return containsElement(elm1, elm2);
  }
  getParentElement(element) {
    return getParentElement(element);
  }
  query(element, selector, multi) {
    return invokeQuery(element, selector, multi);
  }
  computeStyle(element, prop, defaultValue) {
    return defaultValue || "";
  }
  animate(element, keyframes, duration, delay, easing, previousPlayers = [], scrubberAccessRequested) {
    return new NoopAnimationPlayer(duration, delay);
  }
  static \u0275fac = function NoopAnimationDriver_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NoopAnimationDriver)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: _NoopAnimationDriver,
    factory: _NoopAnimationDriver.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NoopAnimationDriver, [{
    type: Injectable
  }], null, null);
})();
var AnimationDriver = class {
  static NOOP = new NoopAnimationDriver();
};
var AnimationStyleNormalizer = class {
};
var DIMENSIONAL_PROP_SET = /* @__PURE__ */ new Set(["width", "height", "minWidth", "minHeight", "maxWidth", "maxHeight", "left", "top", "bottom", "right", "fontSize", "outlineWidth", "outlineOffset", "paddingTop", "paddingLeft", "paddingBottom", "paddingRight", "marginTop", "marginLeft", "marginBottom", "marginRight", "borderRadius", "borderWidth", "borderTopWidth", "borderLeftWidth", "borderRightWidth", "borderBottomWidth", "textIndent", "perspective"]);
var WebAnimationsStyleNormalizer = class extends AnimationStyleNormalizer {
  normalizePropertyName(propertyName, errors) {
    return dashCaseToCamelCase(propertyName);
  }
  normalizeStyleValue(userProvidedProperty, normalizedProperty, value, errors) {
    let unit = "";
    const strVal = value.toString().trim();
    if (DIMENSIONAL_PROP_SET.has(normalizedProperty) && value !== 0 && value !== "0") {
      if (typeof value === "number") {
        unit = "px";
      } else {
        const valAndSuffixMatch = value.match(/^[+-]?[\d\.]+([a-z]*)$/);
        if (valAndSuffixMatch && valAndSuffixMatch[1].length == 0) {
          errors.push(invalidCssUnitValue(userProvidedProperty, value));
        }
      }
    }
    return strVal + unit;
  }
};
function createListOfWarnings(warnings) {
  const LINE_START2 = "\n - ";
  return `${LINE_START2}${warnings.filter(Boolean).map((warning) => warning).join(LINE_START2)}`;
}
function warnTriggerBuild(name, warnings) {
  console.warn(`The animation trigger "${name}" has built with the following warnings:${createListOfWarnings(warnings)}`);
}
function warnRegister(warnings) {
  console.warn(`Animation built with the following warnings:${createListOfWarnings(warnings)}`);
}
function pushUnrecognizedPropertiesWarning(warnings, props) {
  if (props.length) {
    warnings.push(`The following provided properties are not recognized: ${props.join(", ")}`);
  }
}
var ANY_STATE = "*";
function parseTransitionExpr(transitionValue, errors) {
  const expressions = [];
  if (typeof transitionValue == "string") {
    transitionValue.split(/\s*,\s*/).forEach((str) => parseInnerTransitionStr(str, expressions, errors));
  } else {
    expressions.push(transitionValue);
  }
  return expressions;
}
function parseInnerTransitionStr(eventStr, expressions, errors) {
  if (eventStr[0] == ":") {
    const result = parseAnimationAlias(eventStr, errors);
    if (typeof result == "function") {
      expressions.push(result);
      return;
    }
    eventStr = result;
  }
  const match = eventStr.match(/^(\*|[-\w]+)\s*(<?[=-]>)\s*(\*|[-\w]+)$/);
  if (match == null || match.length < 4) {
    errors.push(invalidExpression(eventStr));
    return expressions;
  }
  const fromState = match[1];
  const separator = match[2];
  const toState = match[3];
  expressions.push(makeLambdaFromStates(fromState, toState));
  const isFullAnyStateExpr = fromState == ANY_STATE && toState == ANY_STATE;
  if (separator[0] == "<" && !isFullAnyStateExpr) {
    expressions.push(makeLambdaFromStates(toState, fromState));
  }
  return;
}
function parseAnimationAlias(alias, errors) {
  switch (alias) {
    case ":enter":
      return "void => *";
    case ":leave":
      return "* => void";
    case ":increment":
      return (fromState, toState) => parseFloat(toState) > parseFloat(fromState);
    case ":decrement":
      return (fromState, toState) => parseFloat(toState) < parseFloat(fromState);
    default:
      errors.push(invalidTransitionAlias(alias));
      return "* => *";
  }
}
var TRUE_BOOLEAN_VALUES = /* @__PURE__ */ new Set(["true", "1"]);
var FALSE_BOOLEAN_VALUES = /* @__PURE__ */ new Set(["false", "0"]);
function makeLambdaFromStates(lhs, rhs) {
  const LHS_MATCH_BOOLEAN = TRUE_BOOLEAN_VALUES.has(lhs) || FALSE_BOOLEAN_VALUES.has(lhs);
  const RHS_MATCH_BOOLEAN = TRUE_BOOLEAN_VALUES.has(rhs) || FALSE_BOOLEAN_VALUES.has(rhs);
  return (fromState, toState) => {
    let lhsMatch = lhs == ANY_STATE || lhs == fromState;
    let rhsMatch = rhs == ANY_STATE || rhs == toState;
    if (!lhsMatch && LHS_MATCH_BOOLEAN && typeof fromState === "boolean") {
      lhsMatch = fromState ? TRUE_BOOLEAN_VALUES.has(lhs) : FALSE_BOOLEAN_VALUES.has(lhs);
    }
    if (!rhsMatch && RHS_MATCH_BOOLEAN && typeof toState === "boolean") {
      rhsMatch = toState ? TRUE_BOOLEAN_VALUES.has(rhs) : FALSE_BOOLEAN_VALUES.has(rhs);
    }
    return lhsMatch && rhsMatch;
  };
}
var SELF_TOKEN = ":self";
var SELF_TOKEN_REGEX = /* @__PURE__ */ new RegExp(`s*${SELF_TOKEN}s*,?`, "g");
function buildAnimationAst(driver, metadata, errors, warnings) {
  return new AnimationAstBuilderVisitor(driver).build(metadata, errors, warnings);
}
var ROOT_SELECTOR = "";
var AnimationAstBuilderVisitor = class {
  _driver;
  constructor(_driver) {
    this._driver = _driver;
  }
  build(metadata, errors, warnings) {
    const context = new AnimationAstBuilderContext(errors);
    this._resetContextStyleTimingState(context);
    const ast = visitDslNode(this, normalizeAnimationEntry(metadata), context);
    if (typeof ngDevMode === "undefined" || ngDevMode) {
      if (context.unsupportedCSSPropertiesFound.size) {
        pushUnrecognizedPropertiesWarning(warnings, [...context.unsupportedCSSPropertiesFound.keys()]);
      }
    }
    return ast;
  }
  _resetContextStyleTimingState(context) {
    context.currentQuerySelector = ROOT_SELECTOR;
    context.collectedStyles = /* @__PURE__ */ new Map();
    context.collectedStyles.set(ROOT_SELECTOR, /* @__PURE__ */ new Map());
    context.currentTime = 0;
  }
  visitTrigger(metadata, context) {
    let queryCount = context.queryCount = 0;
    let depCount = context.depCount = 0;
    const states = [];
    const transitions = [];
    if (metadata.name.charAt(0) == "@") {
      context.errors.push(invalidTrigger());
    }
    metadata.definitions.forEach((def) => {
      this._resetContextStyleTimingState(context);
      if (def.type == AnimationMetadataType.State) {
        const stateDef = def;
        const name = stateDef.name;
        name.toString().split(/\s*,\s*/).forEach((n) => {
          stateDef.name = n;
          states.push(this.visitState(stateDef, context));
        });
        stateDef.name = name;
      } else if (def.type == AnimationMetadataType.Transition) {
        const transition = this.visitTransition(def, context);
        queryCount += transition.queryCount;
        depCount += transition.depCount;
        transitions.push(transition);
      } else {
        context.errors.push(invalidDefinition());
      }
    });
    return {
      type: AnimationMetadataType.Trigger,
      name: metadata.name,
      states,
      transitions,
      queryCount,
      depCount,
      options: null
    };
  }
  visitState(metadata, context) {
    const styleAst = this.visitStyle(metadata.styles, context);
    const astParams = metadata.options && metadata.options.params || null;
    if (styleAst.containsDynamicStyles) {
      const missingSubs = /* @__PURE__ */ new Set();
      const params = astParams || {};
      styleAst.styles.forEach((style2) => {
        if (style2 instanceof Map) {
          style2.forEach((value) => {
            extractStyleParams(value).forEach((sub) => {
              if (!params.hasOwnProperty(sub)) {
                missingSubs.add(sub);
              }
            });
          });
        }
      });
      if (missingSubs.size) {
        context.errors.push(invalidState(metadata.name, [...missingSubs.values()]));
      }
    }
    return {
      type: AnimationMetadataType.State,
      name: metadata.name,
      style: styleAst,
      options: astParams ? {
        params: astParams
      } : null
    };
  }
  visitTransition(metadata, context) {
    context.queryCount = 0;
    context.depCount = 0;
    const animation = visitDslNode(this, normalizeAnimationEntry(metadata.animation), context);
    const matchers = parseTransitionExpr(metadata.expr, context.errors);
    return {
      type: AnimationMetadataType.Transition,
      matchers,
      animation,
      queryCount: context.queryCount,
      depCount: context.depCount,
      options: normalizeAnimationOptions(metadata.options)
    };
  }
  visitSequence(metadata, context) {
    return {
      type: AnimationMetadataType.Sequence,
      steps: metadata.steps.map((s) => visitDslNode(this, s, context)),
      options: normalizeAnimationOptions(metadata.options)
    };
  }
  visitGroup(metadata, context) {
    const currentTime = context.currentTime;
    let furthestTime = 0;
    const steps = metadata.steps.map((step) => {
      context.currentTime = currentTime;
      const innerAst = visitDslNode(this, step, context);
      furthestTime = Math.max(furthestTime, context.currentTime);
      return innerAst;
    });
    context.currentTime = furthestTime;
    return {
      type: AnimationMetadataType.Group,
      steps,
      options: normalizeAnimationOptions(metadata.options)
    };
  }
  visitAnimate(metadata, context) {
    const timingAst = constructTimingAst(metadata.timings, context.errors);
    context.currentAnimateTimings = timingAst;
    let styleAst;
    let styleMetadata = metadata.styles ? metadata.styles : style({});
    if (styleMetadata.type == AnimationMetadataType.Keyframes) {
      styleAst = this.visitKeyframes(styleMetadata, context);
    } else {
      let styleMetadata2 = metadata.styles;
      let isEmpty = false;
      if (!styleMetadata2) {
        isEmpty = true;
        const newStyleData = {};
        if (timingAst.easing) {
          newStyleData["easing"] = timingAst.easing;
        }
        styleMetadata2 = style(newStyleData);
      }
      context.currentTime += timingAst.duration + timingAst.delay;
      const _styleAst = this.visitStyle(styleMetadata2, context);
      _styleAst.isEmptyStep = isEmpty;
      styleAst = _styleAst;
    }
    context.currentAnimateTimings = null;
    return {
      type: AnimationMetadataType.Animate,
      timings: timingAst,
      style: styleAst,
      options: null
    };
  }
  visitStyle(metadata, context) {
    const ast = this._makeStyleAst(metadata, context);
    this._validateStyleAst(ast, context);
    return ast;
  }
  _makeStyleAst(metadata, context) {
    const styles = [];
    const metadataStyles = Array.isArray(metadata.styles) ? metadata.styles : [metadata.styles];
    for (let styleTuple of metadataStyles) {
      if (typeof styleTuple === "string") {
        if (styleTuple === AUTO_STYLE) {
          styles.push(styleTuple);
        } else {
          context.errors.push(invalidStyleValue(styleTuple));
        }
      } else {
        styles.push(new Map(Object.entries(styleTuple)));
      }
    }
    let containsDynamicStyles = false;
    let collectedEasing = null;
    styles.forEach((styleData) => {
      if (styleData instanceof Map) {
        if (styleData.has("easing")) {
          collectedEasing = styleData.get("easing");
          styleData.delete("easing");
        }
        if (!containsDynamicStyles) {
          for (let value of styleData.values()) {
            if (value.toString().indexOf(SUBSTITUTION_EXPR_START) >= 0) {
              containsDynamicStyles = true;
              break;
            }
          }
        }
      }
    });
    return {
      type: AnimationMetadataType.Style,
      styles,
      easing: collectedEasing,
      offset: metadata.offset,
      containsDynamicStyles,
      options: null
    };
  }
  _validateStyleAst(ast, context) {
    const timings = context.currentAnimateTimings;
    let endTime = context.currentTime;
    let startTime = context.currentTime;
    if (timings && startTime > 0) {
      startTime -= timings.duration + timings.delay;
    }
    ast.styles.forEach((tuple) => {
      if (typeof tuple === "string") return;
      tuple.forEach((value, prop) => {
        if (typeof ngDevMode === "undefined" || ngDevMode) {
          if (!this._driver.validateStyleProperty(prop)) {
            tuple.delete(prop);
            context.unsupportedCSSPropertiesFound.add(prop);
            return;
          }
        }
        const collectedStyles = context.collectedStyles.get(context.currentQuerySelector);
        const collectedEntry = collectedStyles.get(prop);
        let updateCollectedStyle = true;
        if (collectedEntry) {
          if (startTime != endTime && startTime >= collectedEntry.startTime && endTime <= collectedEntry.endTime) {
            context.errors.push(invalidParallelAnimation(prop, collectedEntry.startTime, collectedEntry.endTime, startTime, endTime));
            updateCollectedStyle = false;
          }
          startTime = collectedEntry.startTime;
        }
        if (updateCollectedStyle) {
          collectedStyles.set(prop, {
            startTime,
            endTime
          });
        }
        if (context.options) {
          validateStyleParams(value, context.options, context.errors);
        }
      });
    });
  }
  visitKeyframes(metadata, context) {
    const ast = {
      type: AnimationMetadataType.Keyframes,
      styles: [],
      options: null
    };
    if (!context.currentAnimateTimings) {
      context.errors.push(invalidKeyframes());
      return ast;
    }
    const MAX_KEYFRAME_OFFSET = 1;
    let totalKeyframesWithOffsets = 0;
    const offsets = [];
    let offsetsOutOfOrder = false;
    let keyframesOutOfRange = false;
    let previousOffset = 0;
    const keyframes = metadata.steps.map((styles) => {
      const style2 = this._makeStyleAst(styles, context);
      let offsetVal = style2.offset != null ? style2.offset : consumeOffset(style2.styles);
      let offset = 0;
      if (offsetVal != null) {
        totalKeyframesWithOffsets++;
        offset = style2.offset = offsetVal;
      }
      keyframesOutOfRange = keyframesOutOfRange || offset < 0 || offset > 1;
      offsetsOutOfOrder = offsetsOutOfOrder || offset < previousOffset;
      previousOffset = offset;
      offsets.push(offset);
      return style2;
    });
    if (keyframesOutOfRange) {
      context.errors.push(invalidOffset());
    }
    if (offsetsOutOfOrder) {
      context.errors.push(keyframeOffsetsOutOfOrder());
    }
    const length = metadata.steps.length;
    let generatedOffset = 0;
    if (totalKeyframesWithOffsets > 0 && totalKeyframesWithOffsets < length) {
      context.errors.push(keyframesMissingOffsets());
    } else if (totalKeyframesWithOffsets == 0) {
      generatedOffset = MAX_KEYFRAME_OFFSET / (length - 1);
    }
    const limit = length - 1;
    const currentTime = context.currentTime;
    const currentAnimateTimings = context.currentAnimateTimings;
    const animateDuration = currentAnimateTimings.duration;
    keyframes.forEach((kf, i) => {
      const offset = generatedOffset > 0 ? i == limit ? 1 : generatedOffset * i : offsets[i];
      const durationUpToThisFrame = offset * animateDuration;
      context.currentTime = currentTime + currentAnimateTimings.delay + durationUpToThisFrame;
      currentAnimateTimings.duration = durationUpToThisFrame;
      this._validateStyleAst(kf, context);
      kf.offset = offset;
      ast.styles.push(kf);
    });
    return ast;
  }
  visitReference(metadata, context) {
    return {
      type: AnimationMetadataType.Reference,
      animation: visitDslNode(this, normalizeAnimationEntry(metadata.animation), context),
      options: normalizeAnimationOptions(metadata.options)
    };
  }
  visitAnimateChild(metadata, context) {
    context.depCount++;
    return {
      type: AnimationMetadataType.AnimateChild,
      options: normalizeAnimationOptions(metadata.options)
    };
  }
  visitAnimateRef(metadata, context) {
    return {
      type: AnimationMetadataType.AnimateRef,
      animation: this.visitReference(metadata.animation, context),
      options: normalizeAnimationOptions(metadata.options)
    };
  }
  visitQuery(metadata, context) {
    const parentSelector = context.currentQuerySelector;
    const options = metadata.options || {};
    context.queryCount++;
    context.currentQuery = metadata;
    const [selector, includeSelf] = normalizeSelector(metadata.selector);
    context.currentQuerySelector = parentSelector.length ? parentSelector + " " + selector : selector;
    getOrSetDefaultValue(context.collectedStyles, context.currentQuerySelector, /* @__PURE__ */ new Map());
    const animation = visitDslNode(this, normalizeAnimationEntry(metadata.animation), context);
    context.currentQuery = null;
    context.currentQuerySelector = parentSelector;
    return {
      type: AnimationMetadataType.Query,
      selector,
      limit: options.limit || 0,
      optional: !!options.optional,
      includeSelf,
      animation,
      originalSelector: metadata.selector,
      options: normalizeAnimationOptions(metadata.options)
    };
  }
  visitStagger(metadata, context) {
    if (!context.currentQuery) {
      context.errors.push(invalidStagger());
    }
    const timings = metadata.timings === "full" ? {
      duration: 0,
      delay: 0,
      easing: "full"
    } : resolveTiming(metadata.timings, context.errors, true);
    return {
      type: AnimationMetadataType.Stagger,
      animation: visitDslNode(this, normalizeAnimationEntry(metadata.animation), context),
      timings,
      options: null
    };
  }
};
function normalizeSelector(selector) {
  const hasAmpersand = selector.split(/\s*,\s*/).find((token) => token == SELF_TOKEN) ? true : false;
  if (hasAmpersand) {
    selector = selector.replace(SELF_TOKEN_REGEX, "");
  }
  selector = selector.replace(/@\*/g, NG_TRIGGER_SELECTOR).replace(/@\w+/g, (match) => NG_TRIGGER_SELECTOR + "-" + match.slice(1)).replace(/:animating/g, NG_ANIMATING_SELECTOR);
  return [selector, hasAmpersand];
}
function normalizeParams(obj) {
  return obj ? __spreadValues({}, obj) : null;
}
var AnimationAstBuilderContext = class {
  errors;
  queryCount = 0;
  depCount = 0;
  currentTransition = null;
  currentQuery = null;
  currentQuerySelector = null;
  currentAnimateTimings = null;
  currentTime = 0;
  collectedStyles = /* @__PURE__ */ new Map();
  options = null;
  unsupportedCSSPropertiesFound = /* @__PURE__ */ new Set();
  constructor(errors) {
    this.errors = errors;
  }
};
function consumeOffset(styles) {
  if (typeof styles == "string") return null;
  let offset = null;
  if (Array.isArray(styles)) {
    styles.forEach((styleTuple) => {
      if (styleTuple instanceof Map && styleTuple.has("offset")) {
        const obj = styleTuple;
        offset = parseFloat(obj.get("offset"));
        obj.delete("offset");
      }
    });
  } else if (styles instanceof Map && styles.has("offset")) {
    const obj = styles;
    offset = parseFloat(obj.get("offset"));
    obj.delete("offset");
  }
  return offset;
}
function constructTimingAst(value, errors) {
  if (value.hasOwnProperty("duration")) {
    return value;
  }
  if (typeof value == "number") {
    const duration = resolveTiming(value, errors).duration;
    return makeTimingAst(duration, 0, "");
  }
  const strValue = value;
  const isDynamic = strValue.split(/\s+/).some((v) => v.charAt(0) == "{" && v.charAt(1) == "{");
  if (isDynamic) {
    const ast = makeTimingAst(0, 0, "");
    ast.dynamic = true;
    ast.strValue = strValue;
    return ast;
  }
  const timings = resolveTiming(strValue, errors);
  return makeTimingAst(timings.duration, timings.delay, timings.easing);
}
function normalizeAnimationOptions(options) {
  if (options) {
    options = __spreadValues({}, options);
    if (options["params"]) {
      options["params"] = normalizeParams(options["params"]);
    }
  } else {
    options = {};
  }
  return options;
}
function makeTimingAst(duration, delay, easing) {
  return {
    duration,
    delay,
    easing
  };
}
function createTimelineInstruction(element, keyframes, preStyleProps, postStyleProps, duration, delay, easing = null, subTimeline = false) {
  return {
    type: 1,
    element,
    keyframes,
    preStyleProps,
    postStyleProps,
    duration,
    delay,
    totalTime: duration + delay,
    easing,
    subTimeline
  };
}
var ElementInstructionMap = class {
  _map = /* @__PURE__ */ new Map();
  get(element) {
    return this._map.get(element) || [];
  }
  append(element, instructions) {
    let existingInstructions = this._map.get(element);
    if (!existingInstructions) {
      this._map.set(element, existingInstructions = []);
    }
    existingInstructions.push(...instructions);
  }
  has(element) {
    return this._map.has(element);
  }
  clear() {
    this._map.clear();
  }
};
var ONE_FRAME_IN_MILLISECONDS = 1;
var ENTER_TOKEN = ":enter";
var ENTER_TOKEN_REGEX = /* @__PURE__ */ new RegExp(ENTER_TOKEN, "g");
var LEAVE_TOKEN = ":leave";
var LEAVE_TOKEN_REGEX = /* @__PURE__ */ new RegExp(LEAVE_TOKEN, "g");
function buildAnimationTimelines(driver, rootElement, ast, enterClassName, leaveClassName, startingStyles = /* @__PURE__ */ new Map(), finalStyles = /* @__PURE__ */ new Map(), options, subInstructions, errors = []) {
  return new AnimationTimelineBuilderVisitor().buildKeyframes(driver, rootElement, ast, enterClassName, leaveClassName, startingStyles, finalStyles, options, subInstructions, errors);
}
var AnimationTimelineBuilderVisitor = class {
  buildKeyframes(driver, rootElement, ast, enterClassName, leaveClassName, startingStyles, finalStyles, options, subInstructions, errors = []) {
    subInstructions = subInstructions || new ElementInstructionMap();
    const context = new AnimationTimelineContext(driver, rootElement, subInstructions, enterClassName, leaveClassName, errors, []);
    context.options = options;
    const delay = options.delay ? resolveTimingValue(options.delay) : 0;
    context.currentTimeline.delayNextStep(delay);
    context.currentTimeline.setStyles([startingStyles], null, context.errors, options);
    visitDslNode(this, ast, context);
    const timelines = context.timelines.filter((timeline) => timeline.containsAnimation());
    if (timelines.length && finalStyles.size) {
      let lastRootTimeline;
      for (let i = timelines.length - 1; i >= 0; i--) {
        const timeline = timelines[i];
        if (timeline.element === rootElement) {
          lastRootTimeline = timeline;
          break;
        }
      }
      if (lastRootTimeline && !lastRootTimeline.allowOnlyTimelineStyles()) {
        lastRootTimeline.setStyles([finalStyles], null, context.errors, options);
      }
    }
    return timelines.length ? timelines.map((timeline) => timeline.buildKeyframes()) : [createTimelineInstruction(rootElement, [], [], [], 0, delay, "", false)];
  }
  visitTrigger(ast, context) {
  }
  visitState(ast, context) {
  }
  visitTransition(ast, context) {
  }
  visitAnimateChild(ast, context) {
    const elementInstructions = context.subInstructions.get(context.element);
    if (elementInstructions) {
      const innerContext = context.createSubContext(ast.options);
      const startTime = context.currentTimeline.currentTime;
      const endTime = this._visitSubInstructions(elementInstructions, innerContext, innerContext.options);
      if (startTime != endTime) {
        context.transformIntoNewTimeline(endTime);
      }
    }
    context.previousNode = ast;
  }
  visitAnimateRef(ast, context) {
    const innerContext = context.createSubContext(ast.options);
    innerContext.transformIntoNewTimeline();
    this._applyAnimationRefDelays([ast.options, ast.animation.options], context, innerContext);
    this.visitReference(ast.animation, innerContext);
    context.transformIntoNewTimeline(innerContext.currentTimeline.currentTime);
    context.previousNode = ast;
  }
  _applyAnimationRefDelays(animationsRefsOptions, context, innerContext) {
    for (const animationRefOptions of animationsRefsOptions) {
      const animationDelay = animationRefOptions?.delay;
      if (animationDelay) {
        const animationDelayValue = typeof animationDelay === "number" ? animationDelay : resolveTimingValue(interpolateParams(animationDelay, animationRefOptions?.params ?? {}, context.errors));
        innerContext.delayNextStep(animationDelayValue);
      }
    }
  }
  _visitSubInstructions(instructions, context, options) {
    const startTime = context.currentTimeline.currentTime;
    let furthestTime = startTime;
    const duration = options.duration != null ? resolveTimingValue(options.duration) : null;
    const delay = options.delay != null ? resolveTimingValue(options.delay) : null;
    if (duration !== 0) {
      instructions.forEach((instruction) => {
        const instructionTimings = context.appendInstructionToTimeline(instruction, duration, delay);
        furthestTime = Math.max(furthestTime, instructionTimings.duration + instructionTimings.delay);
      });
    }
    return furthestTime;
  }
  visitReference(ast, context) {
    context.updateOptions(ast.options, true);
    visitDslNode(this, ast.animation, context);
    context.previousNode = ast;
  }
  visitSequence(ast, context) {
    const subContextCount = context.subContextCount;
    let ctx = context;
    const options = ast.options;
    if (options && (options.params || options.delay)) {
      ctx = context.createSubContext(options);
      ctx.transformIntoNewTimeline();
      if (options.delay != null) {
        if (ctx.previousNode.type == AnimationMetadataType.Style) {
          ctx.currentTimeline.snapshotCurrentStyles();
          ctx.previousNode = DEFAULT_NOOP_PREVIOUS_NODE;
        }
        const delay = resolveTimingValue(options.delay);
        ctx.delayNextStep(delay);
      }
    }
    if (ast.steps.length) {
      ast.steps.forEach((s) => visitDslNode(this, s, ctx));
      ctx.currentTimeline.applyStylesToKeyframe();
      if (ctx.subContextCount > subContextCount) {
        ctx.transformIntoNewTimeline();
      }
    }
    context.previousNode = ast;
  }
  visitGroup(ast, context) {
    const innerTimelines = [];
    let furthestTime = context.currentTimeline.currentTime;
    const delay = ast.options && ast.options.delay ? resolveTimingValue(ast.options.delay) : 0;
    ast.steps.forEach((s) => {
      const innerContext = context.createSubContext(ast.options);
      if (delay) {
        innerContext.delayNextStep(delay);
      }
      visitDslNode(this, s, innerContext);
      furthestTime = Math.max(furthestTime, innerContext.currentTimeline.currentTime);
      innerTimelines.push(innerContext.currentTimeline);
    });
    innerTimelines.forEach((timeline) => context.currentTimeline.mergeTimelineCollectedStyles(timeline));
    context.transformIntoNewTimeline(furthestTime);
    context.previousNode = ast;
  }
  _visitTiming(ast, context) {
    if (ast.dynamic) {
      const strValue = ast.strValue;
      const timingValue = context.params ? interpolateParams(strValue, context.params, context.errors) : strValue;
      return resolveTiming(timingValue, context.errors);
    } else {
      return {
        duration: ast.duration,
        delay: ast.delay,
        easing: ast.easing
      };
    }
  }
  visitAnimate(ast, context) {
    const timings = context.currentAnimateTimings = this._visitTiming(ast.timings, context);
    const timeline = context.currentTimeline;
    if (timings.delay) {
      context.incrementTime(timings.delay);
      timeline.snapshotCurrentStyles();
    }
    const style2 = ast.style;
    if (style2.type == AnimationMetadataType.Keyframes) {
      this.visitKeyframes(style2, context);
    } else {
      context.incrementTime(timings.duration);
      this.visitStyle(style2, context);
      timeline.applyStylesToKeyframe();
    }
    context.currentAnimateTimings = null;
    context.previousNode = ast;
  }
  visitStyle(ast, context) {
    const timeline = context.currentTimeline;
    const timings = context.currentAnimateTimings;
    if (!timings && timeline.hasCurrentStyleProperties()) {
      timeline.forwardFrame();
    }
    const easing = timings && timings.easing || ast.easing;
    if (ast.isEmptyStep) {
      timeline.applyEmptyStep(easing);
    } else {
      timeline.setStyles(ast.styles, easing, context.errors, context.options);
    }
    context.previousNode = ast;
  }
  visitKeyframes(ast, context) {
    const currentAnimateTimings = context.currentAnimateTimings;
    const startTime = context.currentTimeline.duration;
    const duration = currentAnimateTimings.duration;
    const innerContext = context.createSubContext();
    const innerTimeline = innerContext.currentTimeline;
    innerTimeline.easing = currentAnimateTimings.easing;
    ast.styles.forEach((step) => {
      const offset = step.offset || 0;
      innerTimeline.forwardTime(offset * duration);
      innerTimeline.setStyles(step.styles, step.easing, context.errors, context.options);
      innerTimeline.applyStylesToKeyframe();
    });
    context.currentTimeline.mergeTimelineCollectedStyles(innerTimeline);
    context.transformIntoNewTimeline(startTime + duration);
    context.previousNode = ast;
  }
  visitQuery(ast, context) {
    const startTime = context.currentTimeline.currentTime;
    const options = ast.options || {};
    const delay = options.delay ? resolveTimingValue(options.delay) : 0;
    if (delay && (context.previousNode.type === AnimationMetadataType.Style || startTime == 0 && context.currentTimeline.hasCurrentStyleProperties())) {
      context.currentTimeline.snapshotCurrentStyles();
      context.previousNode = DEFAULT_NOOP_PREVIOUS_NODE;
    }
    let furthestTime = startTime;
    const elms = context.invokeQuery(ast.selector, ast.originalSelector, ast.limit, ast.includeSelf, options.optional ? true : false, context.errors);
    context.currentQueryTotal = elms.length;
    let sameElementTimeline = null;
    elms.forEach((element, i) => {
      context.currentQueryIndex = i;
      const innerContext = context.createSubContext(ast.options, element);
      if (delay) {
        innerContext.delayNextStep(delay);
      }
      if (element === context.element) {
        sameElementTimeline = innerContext.currentTimeline;
      }
      visitDslNode(this, ast.animation, innerContext);
      innerContext.currentTimeline.applyStylesToKeyframe();
      const endTime = innerContext.currentTimeline.currentTime;
      furthestTime = Math.max(furthestTime, endTime);
    });
    context.currentQueryIndex = 0;
    context.currentQueryTotal = 0;
    context.transformIntoNewTimeline(furthestTime);
    if (sameElementTimeline) {
      context.currentTimeline.mergeTimelineCollectedStyles(sameElementTimeline);
      context.currentTimeline.snapshotCurrentStyles();
    }
    context.previousNode = ast;
  }
  visitStagger(ast, context) {
    const parentContext = context.parentContext;
    const tl = context.currentTimeline;
    const timings = ast.timings;
    const duration = Math.abs(timings.duration);
    const maxTime = duration * (context.currentQueryTotal - 1);
    let delay = duration * context.currentQueryIndex;
    let staggerTransformer = timings.duration < 0 ? "reverse" : timings.easing;
    switch (staggerTransformer) {
      case "reverse":
        delay = maxTime - delay;
        break;
      case "full":
        delay = parentContext.currentStaggerTime;
        break;
    }
    const timeline = context.currentTimeline;
    if (delay) {
      timeline.delayNextStep(delay);
    }
    const startingTime = timeline.currentTime;
    visitDslNode(this, ast.animation, context);
    context.previousNode = ast;
    parentContext.currentStaggerTime = tl.currentTime - startingTime + (tl.startTime - parentContext.currentTimeline.startTime);
  }
};
var DEFAULT_NOOP_PREVIOUS_NODE = {};
var AnimationTimelineContext = class _AnimationTimelineContext {
  _driver;
  element;
  subInstructions;
  _enterClassName;
  _leaveClassName;
  errors;
  timelines;
  parentContext = null;
  currentTimeline;
  currentAnimateTimings = null;
  previousNode = DEFAULT_NOOP_PREVIOUS_NODE;
  subContextCount = 0;
  options = {};
  currentQueryIndex = 0;
  currentQueryTotal = 0;
  currentStaggerTime = 0;
  constructor(_driver, element, subInstructions, _enterClassName, _leaveClassName, errors, timelines, initialTimeline) {
    this._driver = _driver;
    this.element = element;
    this.subInstructions = subInstructions;
    this._enterClassName = _enterClassName;
    this._leaveClassName = _leaveClassName;
    this.errors = errors;
    this.timelines = timelines;
    this.currentTimeline = initialTimeline || new TimelineBuilder(this._driver, element, 0);
    timelines.push(this.currentTimeline);
  }
  get params() {
    return this.options.params;
  }
  updateOptions(options, skipIfExists) {
    if (!options) return;
    const newOptions = options;
    let optionsToUpdate = this.options;
    if (newOptions.duration != null) {
      optionsToUpdate.duration = resolveTimingValue(newOptions.duration);
    }
    if (newOptions.delay != null) {
      optionsToUpdate.delay = resolveTimingValue(newOptions.delay);
    }
    const newParams = newOptions.params;
    if (newParams) {
      let paramsToUpdate = optionsToUpdate.params;
      if (!paramsToUpdate) {
        paramsToUpdate = this.options.params = {};
      }
      Object.keys(newParams).forEach((name) => {
        if (!skipIfExists || !paramsToUpdate.hasOwnProperty(name)) {
          paramsToUpdate[name] = interpolateParams(newParams[name], paramsToUpdate, this.errors);
        }
      });
    }
  }
  _copyOptions() {
    const options = {};
    if (this.options) {
      const oldParams = this.options.params;
      if (oldParams) {
        const params = options["params"] = {};
        Object.keys(oldParams).forEach((name) => {
          params[name] = oldParams[name];
        });
      }
    }
    return options;
  }
  createSubContext(options = null, element, newTime) {
    const target = element || this.element;
    const context = new _AnimationTimelineContext(this._driver, target, this.subInstructions, this._enterClassName, this._leaveClassName, this.errors, this.timelines, this.currentTimeline.fork(target, newTime || 0));
    context.previousNode = this.previousNode;
    context.currentAnimateTimings = this.currentAnimateTimings;
    context.options = this._copyOptions();
    context.updateOptions(options);
    context.currentQueryIndex = this.currentQueryIndex;
    context.currentQueryTotal = this.currentQueryTotal;
    context.parentContext = this;
    this.subContextCount++;
    return context;
  }
  transformIntoNewTimeline(newTime) {
    this.previousNode = DEFAULT_NOOP_PREVIOUS_NODE;
    this.currentTimeline = this.currentTimeline.fork(this.element, newTime);
    this.timelines.push(this.currentTimeline);
    return this.currentTimeline;
  }
  appendInstructionToTimeline(instruction, duration, delay) {
    const updatedTimings = {
      duration: duration != null ? duration : instruction.duration,
      delay: this.currentTimeline.currentTime + (delay != null ? delay : 0) + instruction.delay,
      easing: ""
    };
    const builder = new SubTimelineBuilder(this._driver, instruction.element, instruction.keyframes, instruction.preStyleProps, instruction.postStyleProps, updatedTimings, instruction.stretchStartingKeyframe);
    this.timelines.push(builder);
    return updatedTimings;
  }
  incrementTime(time) {
    this.currentTimeline.forwardTime(this.currentTimeline.duration + time);
  }
  delayNextStep(delay) {
    if (delay > 0) {
      this.currentTimeline.delayNextStep(delay);
    }
  }
  invokeQuery(selector, originalSelector, limit, includeSelf, optional, errors) {
    let results = [];
    if (includeSelf) {
      results.push(this.element);
    }
    if (selector.length > 0) {
      selector = selector.replace(ENTER_TOKEN_REGEX, "." + this._enterClassName);
      selector = selector.replace(LEAVE_TOKEN_REGEX, "." + this._leaveClassName);
      const multi = limit != 1;
      let elements = this._driver.query(this.element, selector, multi);
      if (limit !== 0) {
        elements = limit < 0 ? elements.slice(elements.length + limit, elements.length) : elements.slice(0, limit);
      }
      results.push(...elements);
    }
    if (!optional && results.length == 0) {
      errors.push(invalidQuery(originalSelector));
    }
    return results;
  }
};
var TimelineBuilder = class _TimelineBuilder {
  _driver;
  element;
  startTime;
  _elementTimelineStylesLookup;
  duration = 0;
  easing = null;
  _previousKeyframe = /* @__PURE__ */ new Map();
  _currentKeyframe = /* @__PURE__ */ new Map();
  _keyframes = /* @__PURE__ */ new Map();
  _styleSummary = /* @__PURE__ */ new Map();
  _localTimelineStyles = /* @__PURE__ */ new Map();
  _globalTimelineStyles;
  _pendingStyles = /* @__PURE__ */ new Map();
  _backFill = /* @__PURE__ */ new Map();
  _currentEmptyStepKeyframe = null;
  constructor(_driver, element, startTime, _elementTimelineStylesLookup) {
    this._driver = _driver;
    this.element = element;
    this.startTime = startTime;
    this._elementTimelineStylesLookup = _elementTimelineStylesLookup;
    if (!this._elementTimelineStylesLookup) {
      this._elementTimelineStylesLookup = /* @__PURE__ */ new Map();
    }
    this._globalTimelineStyles = this._elementTimelineStylesLookup.get(element);
    if (!this._globalTimelineStyles) {
      this._globalTimelineStyles = this._localTimelineStyles;
      this._elementTimelineStylesLookup.set(element, this._localTimelineStyles);
    }
    this._loadKeyframe();
  }
  containsAnimation() {
    switch (this._keyframes.size) {
      case 0:
        return false;
      case 1:
        return this.hasCurrentStyleProperties();
      default:
        return true;
    }
  }
  hasCurrentStyleProperties() {
    return this._currentKeyframe.size > 0;
  }
  get currentTime() {
    return this.startTime + this.duration;
  }
  delayNextStep(delay) {
    const hasPreStyleStep = this._keyframes.size === 1 && this._pendingStyles.size;
    if (this.duration || hasPreStyleStep) {
      this.forwardTime(this.currentTime + delay);
      if (hasPreStyleStep) {
        this.snapshotCurrentStyles();
      }
    } else {
      this.startTime += delay;
    }
  }
  fork(element, currentTime) {
    this.applyStylesToKeyframe();
    return new _TimelineBuilder(this._driver, element, currentTime || this.currentTime, this._elementTimelineStylesLookup);
  }
  _loadKeyframe() {
    if (this._currentKeyframe) {
      this._previousKeyframe = this._currentKeyframe;
    }
    this._currentKeyframe = this._keyframes.get(this.duration);
    if (!this._currentKeyframe) {
      this._currentKeyframe = /* @__PURE__ */ new Map();
      this._keyframes.set(this.duration, this._currentKeyframe);
    }
  }
  forwardFrame() {
    this.duration += ONE_FRAME_IN_MILLISECONDS;
    this._loadKeyframe();
  }
  forwardTime(time) {
    this.applyStylesToKeyframe();
    this.duration = time;
    this._loadKeyframe();
  }
  _updateStyle(prop, value) {
    this._localTimelineStyles.set(prop, value);
    this._globalTimelineStyles.set(prop, value);
    this._styleSummary.set(prop, {
      time: this.currentTime,
      value
    });
  }
  allowOnlyTimelineStyles() {
    return this._currentEmptyStepKeyframe !== this._currentKeyframe;
  }
  applyEmptyStep(easing) {
    if (easing) {
      this._previousKeyframe.set("easing", easing);
    }
    for (let [prop, value] of this._globalTimelineStyles) {
      this._backFill.set(prop, value || AUTO_STYLE);
      this._currentKeyframe.set(prop, AUTO_STYLE);
    }
    this._currentEmptyStepKeyframe = this._currentKeyframe;
  }
  setStyles(input2, easing, errors, options) {
    if (easing) {
      this._previousKeyframe.set("easing", easing);
    }
    const params = options && options.params || {};
    const styles = flattenStyles(input2, this._globalTimelineStyles);
    for (let [prop, value] of styles) {
      const val = interpolateParams(value, params, errors);
      this._pendingStyles.set(prop, val);
      if (!this._localTimelineStyles.has(prop)) {
        this._backFill.set(prop, this._globalTimelineStyles.get(prop) ?? AUTO_STYLE);
      }
      this._updateStyle(prop, val);
    }
  }
  applyStylesToKeyframe() {
    if (this._pendingStyles.size == 0) return;
    this._pendingStyles.forEach((val, prop) => {
      this._currentKeyframe.set(prop, val);
    });
    this._pendingStyles.clear();
    this._localTimelineStyles.forEach((val, prop) => {
      if (!this._currentKeyframe.has(prop)) {
        this._currentKeyframe.set(prop, val);
      }
    });
  }
  snapshotCurrentStyles() {
    for (let [prop, val] of this._localTimelineStyles) {
      this._pendingStyles.set(prop, val);
      this._updateStyle(prop, val);
    }
  }
  getFinalKeyframe() {
    return this._keyframes.get(this.duration);
  }
  get properties() {
    const properties = [];
    for (let prop in this._currentKeyframe) {
      properties.push(prop);
    }
    return properties;
  }
  mergeTimelineCollectedStyles(timeline) {
    timeline._styleSummary.forEach((details1, prop) => {
      const details0 = this._styleSummary.get(prop);
      if (!details0 || details1.time > details0.time) {
        this._updateStyle(prop, details1.value);
      }
    });
  }
  buildKeyframes() {
    this.applyStylesToKeyframe();
    const preStyleProps = /* @__PURE__ */ new Set();
    const postStyleProps = /* @__PURE__ */ new Set();
    const isEmpty = this._keyframes.size === 1 && this.duration === 0;
    let finalKeyframes = [];
    this._keyframes.forEach((keyframe, time) => {
      const finalKeyframe = new Map([...this._backFill, ...keyframe]);
      finalKeyframe.forEach((value, prop) => {
        if (value === \u0275PRE_STYLE) {
          preStyleProps.add(prop);
        } else if (value === AUTO_STYLE) {
          postStyleProps.add(prop);
        }
      });
      if (!isEmpty) {
        finalKeyframe.set("offset", time / this.duration);
      }
      finalKeyframes.push(finalKeyframe);
    });
    const preProps = [...preStyleProps.values()];
    const postProps = [...postStyleProps.values()];
    if (isEmpty) {
      const kf0 = finalKeyframes[0];
      const kf1 = new Map(kf0);
      kf0.set("offset", 0);
      kf1.set("offset", 1);
      finalKeyframes = [kf0, kf1];
    }
    return createTimelineInstruction(this.element, finalKeyframes, preProps, postProps, this.duration, this.startTime, this.easing, false);
  }
};
var SubTimelineBuilder = class extends TimelineBuilder {
  keyframes;
  preStyleProps;
  postStyleProps;
  _stretchStartingKeyframe;
  timings;
  constructor(driver, element, keyframes, preStyleProps, postStyleProps, timings, _stretchStartingKeyframe = false) {
    super(driver, element, timings.delay);
    this.keyframes = keyframes;
    this.preStyleProps = preStyleProps;
    this.postStyleProps = postStyleProps;
    this._stretchStartingKeyframe = _stretchStartingKeyframe;
    this.timings = {
      duration: timings.duration,
      delay: timings.delay,
      easing: timings.easing
    };
  }
  containsAnimation() {
    return this.keyframes.length > 1;
  }
  buildKeyframes() {
    let keyframes = this.keyframes;
    let {
      delay,
      duration,
      easing
    } = this.timings;
    if (this._stretchStartingKeyframe && delay) {
      const newKeyframes = [];
      const totalTime = duration + delay;
      const startingGap = delay / totalTime;
      const newFirstKeyframe = new Map(keyframes[0]);
      newFirstKeyframe.set("offset", 0);
      newKeyframes.push(newFirstKeyframe);
      const oldFirstKeyframe = new Map(keyframes[0]);
      oldFirstKeyframe.set("offset", roundOffset(startingGap));
      newKeyframes.push(oldFirstKeyframe);
      const limit = keyframes.length - 1;
      for (let i = 1; i <= limit; i++) {
        let kf = new Map(keyframes[i]);
        const oldOffset = kf.get("offset");
        const timeAtKeyframe = delay + oldOffset * duration;
        kf.set("offset", roundOffset(timeAtKeyframe / totalTime));
        newKeyframes.push(kf);
      }
      duration = totalTime;
      delay = 0;
      easing = "";
      keyframes = newKeyframes;
    }
    return createTimelineInstruction(this.element, keyframes, this.preStyleProps, this.postStyleProps, duration, delay, easing, true);
  }
};
function roundOffset(offset, decimalPoints = 3) {
  const mult = Math.pow(10, decimalPoints - 1);
  return Math.round(offset * mult) / mult;
}
function flattenStyles(input2, allStyles) {
  const styles = /* @__PURE__ */ new Map();
  let allProperties;
  input2.forEach((token) => {
    if (token === "*") {
      allProperties ??= allStyles.keys();
      for (let prop of allProperties) {
        styles.set(prop, AUTO_STYLE);
      }
    } else {
      for (let [prop, val] of token) {
        styles.set(prop, val);
      }
    }
  });
  return styles;
}
function createTransitionInstruction(element, triggerName, fromState, toState, isRemovalTransition, fromStyles, toStyles, timelines, queriedElements, preStyleProps, postStyleProps, totalTime, errors) {
  return {
    type: 0,
    element,
    triggerName,
    isRemovalTransition,
    fromState,
    fromStyles,
    toState,
    toStyles,
    timelines,
    queriedElements,
    preStyleProps,
    postStyleProps,
    totalTime,
    errors
  };
}
var EMPTY_OBJECT = {};
var AnimationTransitionFactory = class {
  _triggerName;
  ast;
  _stateStyles;
  constructor(_triggerName, ast, _stateStyles) {
    this._triggerName = _triggerName;
    this.ast = ast;
    this._stateStyles = _stateStyles;
  }
  match(currentState, nextState, element, params) {
    return oneOrMoreTransitionsMatch(this.ast.matchers, currentState, nextState, element, params);
  }
  buildStyles(stateName, params, errors) {
    let styler = this._stateStyles.get("*");
    if (stateName !== void 0) {
      styler = this._stateStyles.get(stateName?.toString()) || styler;
    }
    return styler ? styler.buildStyles(params, errors) : /* @__PURE__ */ new Map();
  }
  build(driver, element, currentState, nextState, enterClassName, leaveClassName, currentOptions, nextOptions, subInstructions, skipAstBuild) {
    const errors = [];
    const transitionAnimationParams = this.ast.options && this.ast.options.params || EMPTY_OBJECT;
    const currentAnimationParams = currentOptions && currentOptions.params || EMPTY_OBJECT;
    const currentStateStyles = this.buildStyles(currentState, currentAnimationParams, errors);
    const nextAnimationParams = nextOptions && nextOptions.params || EMPTY_OBJECT;
    const nextStateStyles = this.buildStyles(nextState, nextAnimationParams, errors);
    const queriedElements = /* @__PURE__ */ new Set();
    const preStyleMap = /* @__PURE__ */ new Map();
    const postStyleMap = /* @__PURE__ */ new Map();
    const isRemoval = nextState === "void";
    const animationOptions = {
      params: applyParamDefaults(nextAnimationParams, transitionAnimationParams),
      delay: this.ast.options?.delay
    };
    const timelines = skipAstBuild ? [] : buildAnimationTimelines(driver, element, this.ast.animation, enterClassName, leaveClassName, currentStateStyles, nextStateStyles, animationOptions, subInstructions, errors);
    let totalTime = 0;
    timelines.forEach((tl) => {
      totalTime = Math.max(tl.duration + tl.delay, totalTime);
    });
    if (errors.length) {
      return createTransitionInstruction(element, this._triggerName, currentState, nextState, isRemoval, currentStateStyles, nextStateStyles, [], [], preStyleMap, postStyleMap, totalTime, errors);
    }
    timelines.forEach((tl) => {
      const elm = tl.element;
      const preProps = getOrSetDefaultValue(preStyleMap, elm, /* @__PURE__ */ new Set());
      tl.preStyleProps.forEach((prop) => preProps.add(prop));
      const postProps = getOrSetDefaultValue(postStyleMap, elm, /* @__PURE__ */ new Set());
      tl.postStyleProps.forEach((prop) => postProps.add(prop));
      if (elm !== element) {
        queriedElements.add(elm);
      }
    });
    if (typeof ngDevMode === "undefined" || ngDevMode) {
      checkNonAnimatableInTimelines(timelines, this._triggerName, driver);
    }
    return createTransitionInstruction(element, this._triggerName, currentState, nextState, isRemoval, currentStateStyles, nextStateStyles, timelines, [...queriedElements.values()], preStyleMap, postStyleMap, totalTime);
  }
};
function checkNonAnimatableInTimelines(timelines, triggerName, driver) {
  if (!driver.validateAnimatableStyleProperty) {
    return;
  }
  const allowedNonAnimatableProps = /* @__PURE__ */ new Set(["easing"]);
  const invalidNonAnimatableProps = /* @__PURE__ */ new Set();
  timelines.forEach(({
    keyframes
  }) => {
    const nonAnimatablePropsInitialValues = /* @__PURE__ */ new Map();
    keyframes.forEach((keyframe) => {
      const entriesToCheck = Array.from(keyframe.entries()).filter(([prop]) => !allowedNonAnimatableProps.has(prop));
      for (const [prop, value] of entriesToCheck) {
        if (!driver.validateAnimatableStyleProperty(prop)) {
          if (nonAnimatablePropsInitialValues.has(prop) && !invalidNonAnimatableProps.has(prop)) {
            const propInitialValue = nonAnimatablePropsInitialValues.get(prop);
            if (propInitialValue !== value) {
              invalidNonAnimatableProps.add(prop);
            }
          } else {
            nonAnimatablePropsInitialValues.set(prop, value);
          }
        }
      }
    });
  });
  if (invalidNonAnimatableProps.size > 0) {
    console.warn(`Warning: The animation trigger "${triggerName}" is attempting to animate the following not animatable properties: ` + Array.from(invalidNonAnimatableProps).join(", ") + "\n(to check the list of all animatable properties visit https://developer.mozilla.org/en-US/docs/Web/CSS/CSS_animated_properties)");
  }
}
function oneOrMoreTransitionsMatch(matchFns, currentState, nextState, element, params) {
  return matchFns.some((fn) => fn(currentState, nextState, element, params));
}
function applyParamDefaults(userParams, defaults) {
  const result = __spreadValues({}, defaults);
  Object.entries(userParams).forEach(([key, value]) => {
    if (value != null) {
      result[key] = value;
    }
  });
  return result;
}
var AnimationStateStyles = class {
  styles;
  defaultParams;
  normalizer;
  constructor(styles, defaultParams, normalizer) {
    this.styles = styles;
    this.defaultParams = defaultParams;
    this.normalizer = normalizer;
  }
  buildStyles(params, errors) {
    const finalStyles = /* @__PURE__ */ new Map();
    const combinedParams = applyParamDefaults(params, this.defaultParams);
    this.styles.styles.forEach((value) => {
      if (typeof value !== "string") {
        value.forEach((val, prop) => {
          if (val) {
            val = interpolateParams(val, combinedParams, errors);
          }
          const normalizedProp = this.normalizer.normalizePropertyName(prop, errors);
          val = this.normalizer.normalizeStyleValue(prop, normalizedProp, val, errors);
          finalStyles.set(prop, val);
        });
      }
    });
    return finalStyles;
  }
};
function buildTrigger(name, ast, normalizer) {
  return new AnimationTrigger(name, ast, normalizer);
}
var AnimationTrigger = class {
  name;
  ast;
  _normalizer;
  transitionFactories = [];
  fallbackTransition;
  states = /* @__PURE__ */ new Map();
  constructor(name, ast, _normalizer) {
    this.name = name;
    this.ast = ast;
    this._normalizer = _normalizer;
    ast.states.forEach((ast2) => {
      const defaultParams = ast2.options && ast2.options.params || {};
      this.states.set(ast2.name, new AnimationStateStyles(ast2.style, defaultParams, _normalizer));
    });
    balanceProperties(this.states, "true", "1");
    balanceProperties(this.states, "false", "0");
    ast.transitions.forEach((ast2) => {
      this.transitionFactories.push(new AnimationTransitionFactory(name, ast2, this.states));
    });
    this.fallbackTransition = createFallbackTransition(name, this.states);
  }
  get containsQueries() {
    return this.ast.queryCount > 0;
  }
  matchTransition(currentState, nextState, element, params) {
    const entry = this.transitionFactories.find((f) => f.match(currentState, nextState, element, params));
    return entry || null;
  }
  matchStyles(currentState, params, errors) {
    return this.fallbackTransition.buildStyles(currentState, params, errors);
  }
};
function createFallbackTransition(triggerName, states, normalizer) {
  const matchers = [(fromState, toState) => true];
  const animation = {
    type: AnimationMetadataType.Sequence,
    steps: [],
    options: null
  };
  const transition = {
    type: AnimationMetadataType.Transition,
    animation,
    matchers,
    options: null,
    queryCount: 0,
    depCount: 0
  };
  return new AnimationTransitionFactory(triggerName, transition, states);
}
function balanceProperties(stateMap, key1, key2) {
  if (stateMap.has(key1)) {
    if (!stateMap.has(key2)) {
      stateMap.set(key2, stateMap.get(key1));
    }
  } else if (stateMap.has(key2)) {
    stateMap.set(key1, stateMap.get(key2));
  }
}
var EMPTY_INSTRUCTION_MAP = /* @__PURE__ */ new ElementInstructionMap();
var TimelineAnimationEngine = class {
  bodyNode;
  _driver;
  _normalizer;
  _animations = /* @__PURE__ */ new Map();
  _playersById = /* @__PURE__ */ new Map();
  players = [];
  constructor(bodyNode, _driver, _normalizer) {
    this.bodyNode = bodyNode;
    this._driver = _driver;
    this._normalizer = _normalizer;
  }
  register(id, metadata) {
    const errors = [];
    const warnings = [];
    const ast = buildAnimationAst(this._driver, metadata, errors, warnings);
    if (errors.length) {
      throw registerFailed(errors);
    } else {
      if (typeof ngDevMode === "undefined" || ngDevMode) {
        if (warnings.length) {
          warnRegister(warnings);
        }
      }
      this._animations.set(id, ast);
    }
  }
  _buildPlayer(i, preStyles, postStyles) {
    const element = i.element;
    const keyframes = normalizeKeyframes$1(this._normalizer, i.keyframes, preStyles, postStyles);
    return this._driver.animate(element, keyframes, i.duration, i.delay, i.easing, [], true);
  }
  create(id, element, options = {}) {
    const errors = [];
    const ast = this._animations.get(id);
    let instructions;
    const autoStylesMap = /* @__PURE__ */ new Map();
    if (ast) {
      instructions = buildAnimationTimelines(this._driver, element, ast, ENTER_CLASSNAME, LEAVE_CLASSNAME, /* @__PURE__ */ new Map(), /* @__PURE__ */ new Map(), options, EMPTY_INSTRUCTION_MAP, errors);
      instructions.forEach((inst) => {
        const styles = getOrSetDefaultValue(autoStylesMap, inst.element, /* @__PURE__ */ new Map());
        inst.postStyleProps.forEach((prop) => styles.set(prop, null));
      });
    } else {
      errors.push(missingOrDestroyedAnimation());
      instructions = [];
    }
    if (errors.length) {
      throw createAnimationFailed(errors);
    }
    autoStylesMap.forEach((styles, element2) => {
      styles.forEach((_, prop) => {
        styles.set(prop, this._driver.computeStyle(element2, prop, AUTO_STYLE));
      });
    });
    const players = instructions.map((i) => {
      const styles = autoStylesMap.get(i.element);
      return this._buildPlayer(i, /* @__PURE__ */ new Map(), styles);
    });
    const player = optimizeGroupPlayer(players);
    this._playersById.set(id, player);
    player.onDestroy(() => this.destroy(id));
    this.players.push(player);
    return player;
  }
  destroy(id) {
    const player = this._getPlayer(id);
    player.destroy();
    this._playersById.delete(id);
    const index = this.players.indexOf(player);
    if (index >= 0) {
      this.players.splice(index, 1);
    }
  }
  _getPlayer(id) {
    const player = this._playersById.get(id);
    if (!player) {
      throw missingPlayer(id);
    }
    return player;
  }
  listen(id, element, eventName, callback) {
    const baseEvent = makeAnimationEvent(element, "", "", "");
    listenOnPlayer(this._getPlayer(id), eventName, baseEvent, callback);
    return () => {
    };
  }
  command(id, element, command, args) {
    if (command == "register") {
      this.register(id, args[0]);
      return;
    }
    if (command == "create") {
      const options = args[0] || {};
      this.create(id, element, options);
      return;
    }
    const player = this._getPlayer(id);
    switch (command) {
      case "play":
        player.play();
        break;
      case "pause":
        player.pause();
        break;
      case "reset":
        player.reset();
        break;
      case "restart":
        player.restart();
        break;
      case "finish":
        player.finish();
        break;
      case "init":
        player.init();
        break;
      case "setPosition":
        player.setPosition(parseFloat(args[0]));
        break;
      case "destroy":
        this.destroy(id);
        break;
    }
  }
};
var QUEUED_CLASSNAME = "ng-animate-queued";
var QUEUED_SELECTOR = ".ng-animate-queued";
var DISABLED_CLASSNAME = "ng-animate-disabled";
var DISABLED_SELECTOR = ".ng-animate-disabled";
var STAR_CLASSNAME = "ng-star-inserted";
var STAR_SELECTOR = ".ng-star-inserted";
var EMPTY_PLAYER_ARRAY = [];
var NULL_REMOVAL_STATE = {
  namespaceId: "",
  setForRemoval: false,
  setForMove: false,
  hasAnimation: false,
  removedBeforeQueried: false
};
var NULL_REMOVED_QUERIED_STATE = {
  namespaceId: "",
  setForMove: false,
  setForRemoval: false,
  hasAnimation: false,
  removedBeforeQueried: true
};
var REMOVAL_FLAG = "__ng_removed";
var StateValue = class {
  namespaceId;
  value;
  options;
  get params() {
    return this.options.params;
  }
  constructor(input2, namespaceId = "") {
    this.namespaceId = namespaceId;
    const isObj = input2 && input2.hasOwnProperty("value");
    const value = isObj ? input2["value"] : input2;
    this.value = normalizeTriggerValue(value);
    if (isObj) {
      const _a = input2, {
        value: value2
      } = _a, options = __objRest(_a, [
        "value"
      ]);
      this.options = options;
    } else {
      this.options = {};
    }
    if (!this.options.params) {
      this.options.params = {};
    }
  }
  absorbOptions(options) {
    const newParams = options.params;
    if (newParams) {
      const oldParams = this.options.params;
      Object.keys(newParams).forEach((prop) => {
        if (oldParams[prop] == null) {
          oldParams[prop] = newParams[prop];
        }
      });
    }
  }
};
var VOID_VALUE = "void";
var DEFAULT_STATE_VALUE = /* @__PURE__ */ new StateValue(VOID_VALUE);
var AnimationTransitionNamespace = class {
  id;
  hostElement;
  _engine;
  players = [];
  _triggers = /* @__PURE__ */ new Map();
  _queue = [];
  _elementListeners = /* @__PURE__ */ new Map();
  _hostClassName;
  constructor(id, hostElement, _engine) {
    this.id = id;
    this.hostElement = hostElement;
    this._engine = _engine;
    this._hostClassName = "ng-tns-" + id;
    addClass(hostElement, this._hostClassName);
  }
  listen(element, name, phase, callback) {
    if (!this._triggers.has(name)) {
      throw missingTrigger(phase, name);
    }
    if (phase == null || phase.length == 0) {
      throw missingEvent(name);
    }
    if (!isTriggerEventValid(phase)) {
      throw unsupportedTriggerEvent(phase, name);
    }
    const listeners = getOrSetDefaultValue(this._elementListeners, element, []);
    const data = {
      name,
      phase,
      callback
    };
    listeners.push(data);
    const triggersWithStates = getOrSetDefaultValue(this._engine.statesByElement, element, /* @__PURE__ */ new Map());
    if (!triggersWithStates.has(name)) {
      addClass(element, NG_TRIGGER_CLASSNAME);
      addClass(element, NG_TRIGGER_CLASSNAME + "-" + name);
      triggersWithStates.set(name, DEFAULT_STATE_VALUE);
    }
    return () => {
      this._engine.afterFlush(() => {
        const index = listeners.indexOf(data);
        if (index >= 0) {
          listeners.splice(index, 1);
        }
        if (!this._triggers.has(name)) {
          triggersWithStates.delete(name);
        }
      });
    };
  }
  register(name, ast) {
    if (this._triggers.has(name)) {
      return false;
    } else {
      this._triggers.set(name, ast);
      return true;
    }
  }
  _getTrigger(name) {
    const trigger = this._triggers.get(name);
    if (!trigger) {
      throw unregisteredTrigger(name);
    }
    return trigger;
  }
  trigger(element, triggerName, value, defaultToFallback = true) {
    const trigger = this._getTrigger(triggerName);
    const player = new TransitionAnimationPlayer(this.id, triggerName, element);
    let triggersWithStates = this._engine.statesByElement.get(element);
    if (!triggersWithStates) {
      addClass(element, NG_TRIGGER_CLASSNAME);
      addClass(element, NG_TRIGGER_CLASSNAME + "-" + triggerName);
      this._engine.statesByElement.set(element, triggersWithStates = /* @__PURE__ */ new Map());
    }
    let fromState = triggersWithStates.get(triggerName);
    const toState = new StateValue(value, this.id);
    const isObj = value && value.hasOwnProperty("value");
    if (!isObj && fromState) {
      toState.absorbOptions(fromState.options);
    }
    triggersWithStates.set(triggerName, toState);
    if (!fromState) {
      fromState = DEFAULT_STATE_VALUE;
    }
    const isRemoval = toState.value === VOID_VALUE;
    if (!isRemoval && fromState.value === toState.value) {
      if (!objEquals(fromState.params, toState.params)) {
        const errors = [];
        const fromStyles = trigger.matchStyles(fromState.value, fromState.params, errors);
        const toStyles = trigger.matchStyles(toState.value, toState.params, errors);
        if (errors.length) {
          this._engine.reportError(errors);
        } else {
          this._engine.afterFlush(() => {
            eraseStyles(element, fromStyles);
            setStyles(element, toStyles);
          });
        }
      }
      return;
    }
    const playersOnElement = getOrSetDefaultValue(this._engine.playersByElement, element, []);
    playersOnElement.forEach((player2) => {
      if (player2.namespaceId == this.id && player2.triggerName == triggerName && player2.queued) {
        player2.destroy();
      }
    });
    let transition = trigger.matchTransition(fromState.value, toState.value, element, toState.params);
    let isFallbackTransition = false;
    if (!transition) {
      if (!defaultToFallback) return;
      transition = trigger.fallbackTransition;
      isFallbackTransition = true;
    }
    this._engine.totalQueuedPlayers++;
    this._queue.push({
      element,
      triggerName,
      transition,
      fromState,
      toState,
      player,
      isFallbackTransition
    });
    if (!isFallbackTransition) {
      addClass(element, QUEUED_CLASSNAME);
      player.onStart(() => {
        removeClass(element, QUEUED_CLASSNAME);
      });
    }
    player.onDone(() => {
      let index = this.players.indexOf(player);
      if (index >= 0) {
        this.players.splice(index, 1);
      }
      const players = this._engine.playersByElement.get(element);
      if (players) {
        let index2 = players.indexOf(player);
        if (index2 >= 0) {
          players.splice(index2, 1);
        }
      }
    });
    this.players.push(player);
    playersOnElement.push(player);
    return player;
  }
  deregister(name) {
    this._triggers.delete(name);
    this._engine.statesByElement.forEach((stateMap) => stateMap.delete(name));
    this._elementListeners.forEach((listeners, element) => {
      this._elementListeners.set(element, listeners.filter((entry) => {
        return entry.name != name;
      }));
    });
  }
  clearElementCache(element) {
    this._engine.statesByElement.delete(element);
    this._elementListeners.delete(element);
    const elementPlayers = this._engine.playersByElement.get(element);
    if (elementPlayers) {
      elementPlayers.forEach((player) => player.destroy());
      this._engine.playersByElement.delete(element);
    }
  }
  _signalRemovalForInnerTriggers(rootElement, context) {
    const elements = this._engine.driver.query(rootElement, NG_TRIGGER_SELECTOR, true);
    elements.forEach((elm) => {
      if (elm[REMOVAL_FLAG]) return;
      const namespaces = this._engine.fetchNamespacesByElement(elm);
      if (namespaces.size) {
        namespaces.forEach((ns) => ns.triggerLeaveAnimation(elm, context, false, true));
      } else {
        this.clearElementCache(elm);
      }
    });
    this._engine.afterFlushAnimationsDone(() => elements.forEach((elm) => this.clearElementCache(elm)));
  }
  triggerLeaveAnimation(element, context, destroyAfterComplete, defaultToFallback) {
    const triggerStates = this._engine.statesByElement.get(element);
    const previousTriggersValues = /* @__PURE__ */ new Map();
    if (triggerStates) {
      const players = [];
      triggerStates.forEach((state, triggerName) => {
        previousTriggersValues.set(triggerName, state.value);
        if (this._triggers.has(triggerName)) {
          const player = this.trigger(element, triggerName, VOID_VALUE, defaultToFallback);
          if (player) {
            players.push(player);
          }
        }
      });
      if (players.length) {
        this._engine.markElementAsRemoved(this.id, element, true, context, previousTriggersValues);
        if (destroyAfterComplete) {
          optimizeGroupPlayer(players).onDone(() => this._engine.processLeaveNode(element));
        }
        return true;
      }
    }
    return false;
  }
  prepareLeaveAnimationListeners(element) {
    const listeners = this._elementListeners.get(element);
    const elementStates = this._engine.statesByElement.get(element);
    if (listeners && elementStates) {
      const visitedTriggers = /* @__PURE__ */ new Set();
      listeners.forEach((listener) => {
        const triggerName = listener.name;
        if (visitedTriggers.has(triggerName)) return;
        visitedTriggers.add(triggerName);
        const trigger = this._triggers.get(triggerName);
        const transition = trigger.fallbackTransition;
        const fromState = elementStates.get(triggerName) || DEFAULT_STATE_VALUE;
        const toState = new StateValue(VOID_VALUE);
        const player = new TransitionAnimationPlayer(this.id, triggerName, element);
        this._engine.totalQueuedPlayers++;
        this._queue.push({
          element,
          triggerName,
          transition,
          fromState,
          toState,
          player,
          isFallbackTransition: true
        });
      });
    }
  }
  removeNode(element, context) {
    const engine = this._engine;
    if (element.childElementCount) {
      this._signalRemovalForInnerTriggers(element, context);
    }
    if (this.triggerLeaveAnimation(element, context, true)) return;
    let containsPotentialParentTransition = false;
    if (engine.totalAnimations) {
      const currentPlayers = engine.players.length ? engine.playersByQueriedElement.get(element) : [];
      if (currentPlayers && currentPlayers.length) {
        containsPotentialParentTransition = true;
      } else {
        let parent = element;
        while (parent = parent.parentNode) {
          const triggers = engine.statesByElement.get(parent);
          if (triggers) {
            containsPotentialParentTransition = true;
            break;
          }
        }
      }
    }
    this.prepareLeaveAnimationListeners(element);
    if (containsPotentialParentTransition) {
      engine.markElementAsRemoved(this.id, element, false, context);
    } else {
      const removalFlag = element[REMOVAL_FLAG];
      if (!removalFlag || removalFlag === NULL_REMOVAL_STATE) {
        engine.afterFlush(() => this.clearElementCache(element));
        engine.destroyInnerAnimations(element);
        engine._onRemovalComplete(element, context);
      }
    }
  }
  insertNode(element, parent) {
    addClass(element, this._hostClassName);
  }
  drainQueuedTransitions(microtaskId) {
    const instructions = [];
    this._queue.forEach((entry) => {
      const player = entry.player;
      if (player.destroyed) return;
      const element = entry.element;
      const listeners = this._elementListeners.get(element);
      if (listeners) {
        listeners.forEach((listener) => {
          if (listener.name == entry.triggerName) {
            const baseEvent = makeAnimationEvent(element, entry.triggerName, entry.fromState.value, entry.toState.value);
            baseEvent["_data"] = microtaskId;
            listenOnPlayer(entry.player, listener.phase, baseEvent, listener.callback);
          }
        });
      }
      if (player.markedForDestroy) {
        this._engine.afterFlush(() => {
          player.destroy();
        });
      } else {
        instructions.push(entry);
      }
    });
    this._queue = [];
    return instructions.sort((a, b) => {
      const d0 = a.transition.ast.depCount;
      const d1 = b.transition.ast.depCount;
      if (d0 == 0 || d1 == 0) {
        return d0 - d1;
      }
      return this._engine.driver.containsElement(a.element, b.element) ? 1 : -1;
    });
  }
  destroy(context) {
    this.players.forEach((p) => p.destroy());
    this._signalRemovalForInnerTriggers(this.hostElement, context);
  }
};
var TransitionAnimationEngine = class {
  bodyNode;
  driver;
  _normalizer;
  players = [];
  newHostElements = /* @__PURE__ */ new Map();
  playersByElement = /* @__PURE__ */ new Map();
  playersByQueriedElement = /* @__PURE__ */ new Map();
  statesByElement = /* @__PURE__ */ new Map();
  disabledNodes = /* @__PURE__ */ new Set();
  totalAnimations = 0;
  totalQueuedPlayers = 0;
  _namespaceLookup = {};
  _namespaceList = [];
  _flushFns = [];
  _whenQuietFns = [];
  namespacesByHostElement = /* @__PURE__ */ new Map();
  collectedEnterElements = [];
  collectedLeaveElements = [];
  onRemovalComplete = (element, context) => {
  };
  _onRemovalComplete(element, context) {
    this.onRemovalComplete(element, context);
  }
  constructor(bodyNode, driver, _normalizer) {
    this.bodyNode = bodyNode;
    this.driver = driver;
    this._normalizer = _normalizer;
  }
  get queuedPlayers() {
    const players = [];
    this._namespaceList.forEach((ns) => {
      ns.players.forEach((player) => {
        if (player.queued) {
          players.push(player);
        }
      });
    });
    return players;
  }
  createNamespace(namespaceId, hostElement) {
    const ns = new AnimationTransitionNamespace(namespaceId, hostElement, this);
    if (this.bodyNode && this.driver.containsElement(this.bodyNode, hostElement)) {
      this._balanceNamespaceList(ns, hostElement);
    } else {
      this.newHostElements.set(hostElement, ns);
      this.collectEnterElement(hostElement);
    }
    return this._namespaceLookup[namespaceId] = ns;
  }
  _balanceNamespaceList(ns, hostElement) {
    const namespaceList = this._namespaceList;
    const namespacesByHostElement = this.namespacesByHostElement;
    const limit = namespaceList.length - 1;
    if (limit >= 0) {
      let found = false;
      let ancestor = this.driver.getParentElement(hostElement);
      while (ancestor) {
        const ancestorNs = namespacesByHostElement.get(ancestor);
        if (ancestorNs) {
          const index = namespaceList.indexOf(ancestorNs);
          namespaceList.splice(index + 1, 0, ns);
          found = true;
          break;
        }
        ancestor = this.driver.getParentElement(ancestor);
      }
      if (!found) {
        namespaceList.unshift(ns);
      }
    } else {
      namespaceList.push(ns);
    }
    namespacesByHostElement.set(hostElement, ns);
    return ns;
  }
  register(namespaceId, hostElement) {
    let ns = this._namespaceLookup[namespaceId];
    if (!ns) {
      ns = this.createNamespace(namespaceId, hostElement);
    }
    return ns;
  }
  registerTrigger(namespaceId, name, trigger) {
    let ns = this._namespaceLookup[namespaceId];
    if (ns && ns.register(name, trigger)) {
      this.totalAnimations++;
    }
  }
  destroy(namespaceId, context) {
    if (!namespaceId) return;
    this.afterFlush(() => {
    });
    this.afterFlushAnimationsDone(() => {
      const ns = this._fetchNamespace(namespaceId);
      this.namespacesByHostElement.delete(ns.hostElement);
      const index = this._namespaceList.indexOf(ns);
      if (index >= 0) {
        this._namespaceList.splice(index, 1);
      }
      ns.destroy(context);
      delete this._namespaceLookup[namespaceId];
    });
  }
  _fetchNamespace(id) {
    return this._namespaceLookup[id];
  }
  fetchNamespacesByElement(element) {
    const namespaces = /* @__PURE__ */ new Set();
    const elementStates = this.statesByElement.get(element);
    if (elementStates) {
      for (let stateValue of elementStates.values()) {
        if (stateValue.namespaceId) {
          const ns = this._fetchNamespace(stateValue.namespaceId);
          if (ns) {
            namespaces.add(ns);
          }
        }
      }
    }
    return namespaces;
  }
  trigger(namespaceId, element, name, value) {
    if (isElementNode(element)) {
      const ns = this._fetchNamespace(namespaceId);
      if (ns) {
        ns.trigger(element, name, value);
        return true;
      }
    }
    return false;
  }
  insertNode(namespaceId, element, parent, insertBefore) {
    if (!isElementNode(element)) return;
    const details = element[REMOVAL_FLAG];
    if (details && details.setForRemoval) {
      details.setForRemoval = false;
      details.setForMove = true;
      const index = this.collectedLeaveElements.indexOf(element);
      if (index >= 0) {
        this.collectedLeaveElements.splice(index, 1);
      }
    }
    if (namespaceId) {
      const ns = this._fetchNamespace(namespaceId);
      if (ns) {
        ns.insertNode(element, parent);
      }
    }
    if (insertBefore) {
      this.collectEnterElement(element);
    }
  }
  collectEnterElement(element) {
    this.collectedEnterElements.push(element);
  }
  markElementAsDisabled(element, value) {
    if (value) {
      if (!this.disabledNodes.has(element)) {
        this.disabledNodes.add(element);
        addClass(element, DISABLED_CLASSNAME);
      }
    } else if (this.disabledNodes.has(element)) {
      this.disabledNodes.delete(element);
      removeClass(element, DISABLED_CLASSNAME);
    }
  }
  removeNode(namespaceId, element, context) {
    if (isElementNode(element)) {
      const ns = namespaceId ? this._fetchNamespace(namespaceId) : null;
      if (ns) {
        ns.removeNode(element, context);
      } else {
        this.markElementAsRemoved(namespaceId, element, false, context);
      }
      const hostNS = this.namespacesByHostElement.get(element);
      if (hostNS && hostNS.id !== namespaceId) {
        hostNS.removeNode(element, context);
      }
    } else {
      this._onRemovalComplete(element, context);
    }
  }
  markElementAsRemoved(namespaceId, element, hasAnimation, context, previousTriggersValues) {
    this.collectedLeaveElements.push(element);
    element[REMOVAL_FLAG] = {
      namespaceId,
      setForRemoval: context,
      hasAnimation,
      removedBeforeQueried: false,
      previousTriggersValues
    };
  }
  listen(namespaceId, element, name, phase, callback) {
    if (isElementNode(element)) {
      return this._fetchNamespace(namespaceId).listen(element, name, phase, callback);
    }
    return () => {
    };
  }
  _buildInstruction(entry, subTimelines, enterClassName, leaveClassName, skipBuildAst) {
    return entry.transition.build(this.driver, entry.element, entry.fromState.value, entry.toState.value, enterClassName, leaveClassName, entry.fromState.options, entry.toState.options, subTimelines, skipBuildAst);
  }
  destroyInnerAnimations(containerElement) {
    let elements = this.driver.query(containerElement, NG_TRIGGER_SELECTOR, true);
    elements.forEach((element) => this.destroyActiveAnimationsForElement(element));
    if (this.playersByQueriedElement.size == 0) return;
    elements = this.driver.query(containerElement, NG_ANIMATING_SELECTOR, true);
    elements.forEach((element) => this.finishActiveQueriedAnimationOnElement(element));
  }
  destroyActiveAnimationsForElement(element) {
    const players = this.playersByElement.get(element);
    if (players) {
      players.forEach((player) => {
        if (player.queued) {
          player.markedForDestroy = true;
        } else {
          player.destroy();
        }
      });
    }
  }
  finishActiveQueriedAnimationOnElement(element) {
    const players = this.playersByQueriedElement.get(element);
    if (players) {
      players.forEach((player) => player.finish());
    }
  }
  whenRenderingDone() {
    return new Promise((resolve) => {
      if (this.players.length) {
        return optimizeGroupPlayer(this.players).onDone(() => resolve());
      } else {
        resolve();
      }
    });
  }
  processLeaveNode(element) {
    const details = element[REMOVAL_FLAG];
    if (details && details.setForRemoval) {
      element[REMOVAL_FLAG] = NULL_REMOVAL_STATE;
      if (details.namespaceId) {
        this.destroyInnerAnimations(element);
        const ns = this._fetchNamespace(details.namespaceId);
        if (ns) {
          ns.clearElementCache(element);
        }
      }
      this._onRemovalComplete(element, details.setForRemoval);
    }
    if (element.classList?.contains(DISABLED_CLASSNAME)) {
      this.markElementAsDisabled(element, false);
    }
    this.driver.query(element, DISABLED_SELECTOR, true).forEach((node) => {
      this.markElementAsDisabled(node, false);
    });
  }
  flush(microtaskId = -1) {
    let players = [];
    if (this.newHostElements.size) {
      this.newHostElements.forEach((ns, element) => this._balanceNamespaceList(ns, element));
      this.newHostElements.clear();
    }
    if (this.totalAnimations && this.collectedEnterElements.length) {
      for (let i = 0; i < this.collectedEnterElements.length; i++) {
        const elm = this.collectedEnterElements[i];
        addClass(elm, STAR_CLASSNAME);
      }
    }
    if (this._namespaceList.length && (this.totalQueuedPlayers || this.collectedLeaveElements.length)) {
      const cleanupFns = [];
      try {
        players = this._flushAnimations(cleanupFns, microtaskId);
      } finally {
        for (let i = 0; i < cleanupFns.length; i++) {
          cleanupFns[i]();
        }
      }
    } else {
      for (let i = 0; i < this.collectedLeaveElements.length; i++) {
        const element = this.collectedLeaveElements[i];
        this.processLeaveNode(element);
      }
    }
    this.totalQueuedPlayers = 0;
    this.collectedEnterElements.length = 0;
    this.collectedLeaveElements.length = 0;
    this._flushFns.forEach((fn) => fn());
    this._flushFns = [];
    if (this._whenQuietFns.length) {
      const quietFns = this._whenQuietFns;
      this._whenQuietFns = [];
      if (players.length) {
        optimizeGroupPlayer(players).onDone(() => {
          quietFns.forEach((fn) => fn());
        });
      } else {
        quietFns.forEach((fn) => fn());
      }
    }
  }
  reportError(errors) {
    throw triggerTransitionsFailed(errors);
  }
  _flushAnimations(cleanupFns, microtaskId) {
    const subTimelines = new ElementInstructionMap();
    const skippedPlayers = [];
    const skippedPlayersMap = /* @__PURE__ */ new Map();
    const queuedInstructions = [];
    const queriedElements = /* @__PURE__ */ new Map();
    const allPreStyleElements = /* @__PURE__ */ new Map();
    const allPostStyleElements = /* @__PURE__ */ new Map();
    const disabledElementsSet = /* @__PURE__ */ new Set();
    this.disabledNodes.forEach((node) => {
      disabledElementsSet.add(node);
      const nodesThatAreDisabled = this.driver.query(node, QUEUED_SELECTOR, true);
      for (let i2 = 0; i2 < nodesThatAreDisabled.length; i2++) {
        disabledElementsSet.add(nodesThatAreDisabled[i2]);
      }
    });
    const bodyNode = this.bodyNode;
    const allTriggerElements = Array.from(this.statesByElement.keys());
    const enterNodeMap = buildRootMap(allTriggerElements, this.collectedEnterElements);
    const enterNodeMapIds = /* @__PURE__ */ new Map();
    let i = 0;
    enterNodeMap.forEach((nodes, root) => {
      const className = ENTER_CLASSNAME + i++;
      enterNodeMapIds.set(root, className);
      nodes.forEach((node) => addClass(node, className));
    });
    const allLeaveNodes = [];
    const mergedLeaveNodes = /* @__PURE__ */ new Set();
    const leaveNodesWithoutAnimations = /* @__PURE__ */ new Set();
    for (let i2 = 0; i2 < this.collectedLeaveElements.length; i2++) {
      const element = this.collectedLeaveElements[i2];
      const details = element[REMOVAL_FLAG];
      if (details && details.setForRemoval) {
        allLeaveNodes.push(element);
        mergedLeaveNodes.add(element);
        if (details.hasAnimation) {
          this.driver.query(element, STAR_SELECTOR, true).forEach((elm) => mergedLeaveNodes.add(elm));
        } else {
          leaveNodesWithoutAnimations.add(element);
        }
      }
    }
    const leaveNodeMapIds = /* @__PURE__ */ new Map();
    const leaveNodeMap = buildRootMap(allTriggerElements, Array.from(mergedLeaveNodes));
    leaveNodeMap.forEach((nodes, root) => {
      const className = LEAVE_CLASSNAME + i++;
      leaveNodeMapIds.set(root, className);
      nodes.forEach((node) => addClass(node, className));
    });
    cleanupFns.push(() => {
      enterNodeMap.forEach((nodes, root) => {
        const className = enterNodeMapIds.get(root);
        nodes.forEach((node) => removeClass(node, className));
      });
      leaveNodeMap.forEach((nodes, root) => {
        const className = leaveNodeMapIds.get(root);
        nodes.forEach((node) => removeClass(node, className));
      });
      allLeaveNodes.forEach((element) => {
        this.processLeaveNode(element);
      });
    });
    const allPlayers = [];
    const erroneousTransitions = [];
    for (let i2 = this._namespaceList.length - 1; i2 >= 0; i2--) {
      const ns = this._namespaceList[i2];
      ns.drainQueuedTransitions(microtaskId).forEach((entry) => {
        const player = entry.player;
        const element = entry.element;
        allPlayers.push(player);
        if (this.collectedEnterElements.length) {
          const details = element[REMOVAL_FLAG];
          if (details && details.setForMove) {
            if (details.previousTriggersValues && details.previousTriggersValues.has(entry.triggerName)) {
              const previousValue = details.previousTriggersValues.get(entry.triggerName);
              const triggersWithStates = this.statesByElement.get(entry.element);
              if (triggersWithStates && triggersWithStates.has(entry.triggerName)) {
                const state = triggersWithStates.get(entry.triggerName);
                state.value = previousValue;
                triggersWithStates.set(entry.triggerName, state);
              }
            }
            player.destroy();
            return;
          }
        }
        const nodeIsOrphaned = !bodyNode || !this.driver.containsElement(bodyNode, element);
        const leaveClassName = leaveNodeMapIds.get(element);
        const enterClassName = enterNodeMapIds.get(element);
        const instruction = this._buildInstruction(entry, subTimelines, enterClassName, leaveClassName, nodeIsOrphaned);
        if (instruction.errors && instruction.errors.length) {
          erroneousTransitions.push(instruction);
          return;
        }
        if (nodeIsOrphaned) {
          player.onStart(() => eraseStyles(element, instruction.fromStyles));
          player.onDestroy(() => setStyles(element, instruction.toStyles));
          skippedPlayers.push(player);
          return;
        }
        if (entry.isFallbackTransition) {
          player.onStart(() => eraseStyles(element, instruction.fromStyles));
          player.onDestroy(() => setStyles(element, instruction.toStyles));
          skippedPlayers.push(player);
          return;
        }
        const timelines = [];
        instruction.timelines.forEach((tl) => {
          tl.stretchStartingKeyframe = true;
          if (!this.disabledNodes.has(tl.element)) {
            timelines.push(tl);
          }
        });
        instruction.timelines = timelines;
        subTimelines.append(element, instruction.timelines);
        const tuple = {
          instruction,
          player,
          element
        };
        queuedInstructions.push(tuple);
        instruction.queriedElements.forEach((element2) => getOrSetDefaultValue(queriedElements, element2, []).push(player));
        instruction.preStyleProps.forEach((stringMap, element2) => {
          if (stringMap.size) {
            let setVal = allPreStyleElements.get(element2);
            if (!setVal) {
              allPreStyleElements.set(element2, setVal = /* @__PURE__ */ new Set());
            }
            stringMap.forEach((_, prop) => setVal.add(prop));
          }
        });
        instruction.postStyleProps.forEach((stringMap, element2) => {
          let setVal = allPostStyleElements.get(element2);
          if (!setVal) {
            allPostStyleElements.set(element2, setVal = /* @__PURE__ */ new Set());
          }
          stringMap.forEach((_, prop) => setVal.add(prop));
        });
      });
    }
    if (erroneousTransitions.length) {
      const errors = [];
      erroneousTransitions.forEach((instruction) => {
        errors.push(transitionFailed(instruction.triggerName, instruction.errors));
      });
      allPlayers.forEach((player) => player.destroy());
      this.reportError(errors);
    }
    const allPreviousPlayersMap = /* @__PURE__ */ new Map();
    const animationElementMap = /* @__PURE__ */ new Map();
    queuedInstructions.forEach((entry) => {
      const element = entry.element;
      if (subTimelines.has(element)) {
        animationElementMap.set(element, element);
        this._beforeAnimationBuild(entry.player.namespaceId, entry.instruction, allPreviousPlayersMap);
      }
    });
    skippedPlayers.forEach((player) => {
      const element = player.element;
      const previousPlayers = this._getPreviousPlayers(element, false, player.namespaceId, player.triggerName, null);
      previousPlayers.forEach((prevPlayer) => {
        getOrSetDefaultValue(allPreviousPlayersMap, element, []).push(prevPlayer);
        prevPlayer.destroy();
      });
    });
    const replaceNodes = allLeaveNodes.filter((node) => {
      return replacePostStylesAsPre(node, allPreStyleElements, allPostStyleElements);
    });
    const postStylesMap = /* @__PURE__ */ new Map();
    const allLeaveQueriedNodes = cloakAndComputeStyles(postStylesMap, this.driver, leaveNodesWithoutAnimations, allPostStyleElements, AUTO_STYLE);
    allLeaveQueriedNodes.forEach((node) => {
      if (replacePostStylesAsPre(node, allPreStyleElements, allPostStyleElements)) {
        replaceNodes.push(node);
      }
    });
    const preStylesMap = /* @__PURE__ */ new Map();
    enterNodeMap.forEach((nodes, root) => {
      cloakAndComputeStyles(preStylesMap, this.driver, new Set(nodes), allPreStyleElements, \u0275PRE_STYLE);
    });
    replaceNodes.forEach((node) => {
      const post = postStylesMap.get(node);
      const pre = preStylesMap.get(node);
      postStylesMap.set(node, new Map([...post?.entries() ?? [], ...pre?.entries() ?? []]));
    });
    const rootPlayers = [];
    const subPlayers = [];
    const NO_PARENT_ANIMATION_ELEMENT_DETECTED = {};
    queuedInstructions.forEach((entry) => {
      const {
        element,
        player,
        instruction
      } = entry;
      if (subTimelines.has(element)) {
        if (disabledElementsSet.has(element)) {
          player.onDestroy(() => setStyles(element, instruction.toStyles));
          player.disabled = true;
          player.overrideTotalTime(instruction.totalTime);
          skippedPlayers.push(player);
          return;
        }
        let parentWithAnimation = NO_PARENT_ANIMATION_ELEMENT_DETECTED;
        if (animationElementMap.size > 1) {
          let elm = element;
          const parentsToAdd = [];
          while (elm = elm.parentNode) {
            const detectedParent = animationElementMap.get(elm);
            if (detectedParent) {
              parentWithAnimation = detectedParent;
              break;
            }
            parentsToAdd.push(elm);
          }
          parentsToAdd.forEach((parent) => animationElementMap.set(parent, parentWithAnimation));
        }
        const innerPlayer = this._buildAnimation(player.namespaceId, instruction, allPreviousPlayersMap, skippedPlayersMap, preStylesMap, postStylesMap);
        player.setRealPlayer(innerPlayer);
        if (parentWithAnimation === NO_PARENT_ANIMATION_ELEMENT_DETECTED) {
          rootPlayers.push(player);
        } else {
          const parentPlayers = this.playersByElement.get(parentWithAnimation);
          if (parentPlayers && parentPlayers.length) {
            player.parentPlayer = optimizeGroupPlayer(parentPlayers);
          }
          skippedPlayers.push(player);
        }
      } else {
        eraseStyles(element, instruction.fromStyles);
        player.onDestroy(() => setStyles(element, instruction.toStyles));
        subPlayers.push(player);
        if (disabledElementsSet.has(element)) {
          skippedPlayers.push(player);
        }
      }
    });
    subPlayers.forEach((player) => {
      const playersForElement = skippedPlayersMap.get(player.element);
      if (playersForElement && playersForElement.length) {
        const innerPlayer = optimizeGroupPlayer(playersForElement);
        player.setRealPlayer(innerPlayer);
      }
    });
    skippedPlayers.forEach((player) => {
      if (player.parentPlayer) {
        player.syncPlayerEvents(player.parentPlayer);
      } else {
        player.destroy();
      }
    });
    for (let i2 = 0; i2 < allLeaveNodes.length; i2++) {
      const element = allLeaveNodes[i2];
      const details = element[REMOVAL_FLAG];
      removeClass(element, LEAVE_CLASSNAME);
      if (details && details.hasAnimation) continue;
      let players = [];
      if (queriedElements.size) {
        let queriedPlayerResults = queriedElements.get(element);
        if (queriedPlayerResults && queriedPlayerResults.length) {
          players.push(...queriedPlayerResults);
        }
        let queriedInnerElements = this.driver.query(element, NG_ANIMATING_SELECTOR, true);
        for (let j = 0; j < queriedInnerElements.length; j++) {
          let queriedPlayers = queriedElements.get(queriedInnerElements[j]);
          if (queriedPlayers && queriedPlayers.length) {
            players.push(...queriedPlayers);
          }
        }
      }
      const activePlayers = players.filter((p) => !p.destroyed);
      if (activePlayers.length) {
        removeNodesAfterAnimationDone(this, element, activePlayers);
      } else {
        this.processLeaveNode(element);
      }
    }
    allLeaveNodes.length = 0;
    rootPlayers.forEach((player) => {
      this.players.push(player);
      player.onDone(() => {
        player.destroy();
        const index = this.players.indexOf(player);
        this.players.splice(index, 1);
      });
      player.play();
    });
    return rootPlayers;
  }
  afterFlush(callback) {
    this._flushFns.push(callback);
  }
  afterFlushAnimationsDone(callback) {
    this._whenQuietFns.push(callback);
  }
  _getPreviousPlayers(element, isQueriedElement, namespaceId, triggerName, toStateValue) {
    let players = [];
    if (isQueriedElement) {
      const queriedElementPlayers = this.playersByQueriedElement.get(element);
      if (queriedElementPlayers) {
        players = queriedElementPlayers;
      }
    } else {
      const elementPlayers = this.playersByElement.get(element);
      if (elementPlayers) {
        const isRemovalAnimation = !toStateValue || toStateValue == VOID_VALUE;
        elementPlayers.forEach((player) => {
          if (player.queued) return;
          if (!isRemovalAnimation && player.triggerName != triggerName) return;
          players.push(player);
        });
      }
    }
    if (namespaceId || triggerName) {
      players = players.filter((player) => {
        if (namespaceId && namespaceId != player.namespaceId) return false;
        if (triggerName && triggerName != player.triggerName) return false;
        return true;
      });
    }
    return players;
  }
  _beforeAnimationBuild(namespaceId, instruction, allPreviousPlayersMap) {
    const triggerName = instruction.triggerName;
    const rootElement = instruction.element;
    const targetNameSpaceId = instruction.isRemovalTransition ? void 0 : namespaceId;
    const targetTriggerName = instruction.isRemovalTransition ? void 0 : triggerName;
    for (const timelineInstruction of instruction.timelines) {
      const element = timelineInstruction.element;
      const isQueriedElement = element !== rootElement;
      const players = getOrSetDefaultValue(allPreviousPlayersMap, element, []);
      const previousPlayers = this._getPreviousPlayers(element, isQueriedElement, targetNameSpaceId, targetTriggerName, instruction.toState);
      previousPlayers.forEach((player) => {
        const realPlayer = player.getRealPlayer();
        if (realPlayer.beforeDestroy) {
          realPlayer.beforeDestroy();
        }
        player.destroy();
        players.push(player);
      });
    }
    eraseStyles(rootElement, instruction.fromStyles);
  }
  _buildAnimation(namespaceId, instruction, allPreviousPlayersMap, skippedPlayersMap, preStylesMap, postStylesMap) {
    const triggerName = instruction.triggerName;
    const rootElement = instruction.element;
    const allQueriedPlayers = [];
    const allConsumedElements = /* @__PURE__ */ new Set();
    const allSubElements = /* @__PURE__ */ new Set();
    const allNewPlayers = instruction.timelines.map((timelineInstruction) => {
      const element = timelineInstruction.element;
      allConsumedElements.add(element);
      const details = element[REMOVAL_FLAG];
      if (details && details.removedBeforeQueried) return new NoopAnimationPlayer(timelineInstruction.duration, timelineInstruction.delay);
      const isQueriedElement = element !== rootElement;
      const previousPlayers = flattenGroupPlayers((allPreviousPlayersMap.get(element) || EMPTY_PLAYER_ARRAY).map((p) => p.getRealPlayer())).filter((p) => {
        const pp = p;
        return pp.element ? pp.element === element : false;
      });
      const preStyles = preStylesMap.get(element);
      const postStyles = postStylesMap.get(element);
      const keyframes = normalizeKeyframes$1(this._normalizer, timelineInstruction.keyframes, preStyles, postStyles);
      const player2 = this._buildPlayer(timelineInstruction, keyframes, previousPlayers);
      if (timelineInstruction.subTimeline && skippedPlayersMap) {
        allSubElements.add(element);
      }
      if (isQueriedElement) {
        const wrappedPlayer = new TransitionAnimationPlayer(namespaceId, triggerName, element);
        wrappedPlayer.setRealPlayer(player2);
        allQueriedPlayers.push(wrappedPlayer);
      }
      return player2;
    });
    allQueriedPlayers.forEach((player2) => {
      getOrSetDefaultValue(this.playersByQueriedElement, player2.element, []).push(player2);
      player2.onDone(() => deleteOrUnsetInMap(this.playersByQueriedElement, player2.element, player2));
    });
    allConsumedElements.forEach((element) => addClass(element, NG_ANIMATING_CLASSNAME));
    const player = optimizeGroupPlayer(allNewPlayers);
    player.onDestroy(() => {
      allConsumedElements.forEach((element) => removeClass(element, NG_ANIMATING_CLASSNAME));
      setStyles(rootElement, instruction.toStyles);
    });
    allSubElements.forEach((element) => {
      getOrSetDefaultValue(skippedPlayersMap, element, []).push(player);
    });
    return player;
  }
  _buildPlayer(instruction, keyframes, previousPlayers) {
    if (keyframes.length > 0) {
      return this.driver.animate(instruction.element, keyframes, instruction.duration, instruction.delay, instruction.easing, previousPlayers);
    }
    return new NoopAnimationPlayer(instruction.duration, instruction.delay);
  }
};
var TransitionAnimationPlayer = class {
  namespaceId;
  triggerName;
  element;
  _player = new NoopAnimationPlayer();
  _containsRealPlayer = false;
  _queuedCallbacks = /* @__PURE__ */ new Map();
  destroyed = false;
  parentPlayer = null;
  markedForDestroy = false;
  disabled = false;
  queued = true;
  totalTime = 0;
  constructor(namespaceId, triggerName, element) {
    this.namespaceId = namespaceId;
    this.triggerName = triggerName;
    this.element = element;
  }
  setRealPlayer(player) {
    if (this._containsRealPlayer) return;
    this._player = player;
    this._queuedCallbacks.forEach((callbacks, phase) => {
      callbacks.forEach((callback) => listenOnPlayer(player, phase, void 0, callback));
    });
    this._queuedCallbacks.clear();
    this._containsRealPlayer = true;
    this.overrideTotalTime(player.totalTime);
    this.queued = false;
  }
  getRealPlayer() {
    return this._player;
  }
  overrideTotalTime(totalTime) {
    this.totalTime = totalTime;
  }
  syncPlayerEvents(player) {
    const p = this._player;
    if (p.triggerCallback) {
      player.onStart(() => p.triggerCallback("start"));
    }
    player.onDone(() => this.finish());
    player.onDestroy(() => this.destroy());
  }
  _queueEvent(name, callback) {
    getOrSetDefaultValue(this._queuedCallbacks, name, []).push(callback);
  }
  onDone(fn) {
    if (this.queued) {
      this._queueEvent("done", fn);
    }
    this._player.onDone(fn);
  }
  onStart(fn) {
    if (this.queued) {
      this._queueEvent("start", fn);
    }
    this._player.onStart(fn);
  }
  onDestroy(fn) {
    if (this.queued) {
      this._queueEvent("destroy", fn);
    }
    this._player.onDestroy(fn);
  }
  init() {
    this._player.init();
  }
  hasStarted() {
    return this.queued ? false : this._player.hasStarted();
  }
  play() {
    !this.queued && this._player.play();
  }
  pause() {
    !this.queued && this._player.pause();
  }
  restart() {
    !this.queued && this._player.restart();
  }
  finish() {
    this._player.finish();
  }
  destroy() {
    this.destroyed = true;
    this._player.destroy();
  }
  reset() {
    !this.queued && this._player.reset();
  }
  setPosition(p) {
    if (!this.queued) {
      this._player.setPosition(p);
    }
  }
  getPosition() {
    return this.queued ? 0 : this._player.getPosition();
  }
  triggerCallback(phaseName) {
    const p = this._player;
    if (p.triggerCallback) {
      p.triggerCallback(phaseName);
    }
  }
};
function deleteOrUnsetInMap(map, key, value) {
  let currentValues = map.get(key);
  if (currentValues) {
    if (currentValues.length) {
      const index = currentValues.indexOf(value);
      currentValues.splice(index, 1);
    }
    if (currentValues.length == 0) {
      map.delete(key);
    }
  }
  return currentValues;
}
function normalizeTriggerValue(value) {
  return value != null ? value : null;
}
function isElementNode(node) {
  return node && node["nodeType"] === 1;
}
function isTriggerEventValid(eventName) {
  return eventName == "start" || eventName == "done";
}
function cloakElement(element, value) {
  const oldValue = element.style.display;
  element.style.display = value != null ? value : "none";
  return oldValue;
}
function cloakAndComputeStyles(valuesMap, driver, elements, elementPropsMap, defaultStyle) {
  const cloakVals = [];
  elements.forEach((element) => cloakVals.push(cloakElement(element)));
  const failedElements = [];
  elementPropsMap.forEach((props, element) => {
    const styles = /* @__PURE__ */ new Map();
    props.forEach((prop) => {
      const value = driver.computeStyle(element, prop, defaultStyle);
      styles.set(prop, value);
      if (!value || value.length == 0) {
        element[REMOVAL_FLAG] = NULL_REMOVED_QUERIED_STATE;
        failedElements.push(element);
      }
    });
    valuesMap.set(element, styles);
  });
  let i = 0;
  elements.forEach((element) => cloakElement(element, cloakVals[i++]));
  return failedElements;
}
function buildRootMap(roots, nodes) {
  const rootMap = /* @__PURE__ */ new Map();
  roots.forEach((root) => rootMap.set(root, []));
  if (nodes.length == 0) return rootMap;
  const NULL_NODE = 1;
  const nodeSet = new Set(nodes);
  const localRootMap = /* @__PURE__ */ new Map();
  function getRoot(node) {
    if (!node) return NULL_NODE;
    let root = localRootMap.get(node);
    if (root) return root;
    const parent = node.parentNode;
    if (rootMap.has(parent)) {
      root = parent;
    } else if (nodeSet.has(parent)) {
      root = NULL_NODE;
    } else {
      root = getRoot(parent);
    }
    localRootMap.set(node, root);
    return root;
  }
  nodes.forEach((node) => {
    const root = getRoot(node);
    if (root !== NULL_NODE) {
      rootMap.get(root).push(node);
    }
  });
  return rootMap;
}
function addClass(element, className) {
  element.classList?.add(className);
}
function removeClass(element, className) {
  element.classList?.remove(className);
}
function removeNodesAfterAnimationDone(engine, element, players) {
  optimizeGroupPlayer(players).onDone(() => engine.processLeaveNode(element));
}
function flattenGroupPlayers(players) {
  const finalPlayers = [];
  _flattenGroupPlayersRecur(players, finalPlayers);
  return finalPlayers;
}
function _flattenGroupPlayersRecur(players, finalPlayers) {
  for (let i = 0; i < players.length; i++) {
    const player = players[i];
    if (player instanceof AnimationGroupPlayer) {
      _flattenGroupPlayersRecur(player.players, finalPlayers);
    } else {
      finalPlayers.push(player);
    }
  }
}
function objEquals(a, b) {
  const k1 = Object.keys(a);
  const k2 = Object.keys(b);
  if (k1.length != k2.length) return false;
  for (let i = 0; i < k1.length; i++) {
    const prop = k1[i];
    if (!b.hasOwnProperty(prop) || a[prop] !== b[prop]) return false;
  }
  return true;
}
function replacePostStylesAsPre(element, allPreStyleElements, allPostStyleElements) {
  const postEntry = allPostStyleElements.get(element);
  if (!postEntry) return false;
  let preEntry = allPreStyleElements.get(element);
  if (preEntry) {
    postEntry.forEach((data) => preEntry.add(data));
  } else {
    allPreStyleElements.set(element, postEntry);
  }
  allPostStyleElements.delete(element);
  return true;
}
var AnimationEngine = class {
  _driver;
  _normalizer;
  _transitionEngine;
  _timelineEngine;
  _triggerCache = {};
  onRemovalComplete = (element, context) => {
  };
  constructor(doc, _driver, _normalizer) {
    this._driver = _driver;
    this._normalizer = _normalizer;
    this._transitionEngine = new TransitionAnimationEngine(doc.body, _driver, _normalizer);
    this._timelineEngine = new TimelineAnimationEngine(doc.body, _driver, _normalizer);
    this._transitionEngine.onRemovalComplete = (element, context) => this.onRemovalComplete(element, context);
  }
  registerTrigger(componentId, namespaceId, hostElement, name, metadata) {
    const cacheKey = componentId + "-" + name;
    let trigger = this._triggerCache[cacheKey];
    if (!trigger) {
      const errors = [];
      const warnings = [];
      const ast = buildAnimationAst(this._driver, metadata, errors, warnings);
      if (errors.length) {
        throw triggerBuildFailed(name, errors);
      }
      if (typeof ngDevMode === "undefined" || ngDevMode) {
        if (warnings.length) {
          warnTriggerBuild(name, warnings);
        }
      }
      trigger = buildTrigger(name, ast, this._normalizer);
      this._triggerCache[cacheKey] = trigger;
    }
    this._transitionEngine.registerTrigger(namespaceId, name, trigger);
  }
  register(namespaceId, hostElement) {
    this._transitionEngine.register(namespaceId, hostElement);
  }
  destroy(namespaceId, context) {
    this._transitionEngine.destroy(namespaceId, context);
  }
  onInsert(namespaceId, element, parent, insertBefore) {
    this._transitionEngine.insertNode(namespaceId, element, parent, insertBefore);
  }
  onRemove(namespaceId, element, context) {
    this._transitionEngine.removeNode(namespaceId, element, context);
  }
  disableAnimations(element, disable) {
    this._transitionEngine.markElementAsDisabled(element, disable);
  }
  process(namespaceId, element, property, value) {
    if (property.charAt(0) == "@") {
      const [id, action] = parseTimelineCommand(property);
      const args = value;
      this._timelineEngine.command(id, element, action, args);
    } else {
      this._transitionEngine.trigger(namespaceId, element, property, value);
    }
  }
  listen(namespaceId, element, eventName, eventPhase, callback) {
    if (eventName.charAt(0) == "@") {
      const [id, action] = parseTimelineCommand(eventName);
      return this._timelineEngine.listen(id, element, action, callback);
    }
    return this._transitionEngine.listen(namespaceId, element, eventName, eventPhase, callback);
  }
  flush(microtaskId = -1) {
    this._transitionEngine.flush(microtaskId);
  }
  get players() {
    return [...this._transitionEngine.players, ...this._timelineEngine.players];
  }
  whenRenderingDone() {
    return this._transitionEngine.whenRenderingDone();
  }
  afterFlushAnimationsDone(cb) {
    this._transitionEngine.afterFlushAnimationsDone(cb);
  }
};
function packageNonAnimatableStyles(element, styles) {
  let startStyles = null;
  let endStyles = null;
  if (Array.isArray(styles) && styles.length) {
    startStyles = filterNonAnimatableStyles(styles[0]);
    if (styles.length > 1) {
      endStyles = filterNonAnimatableStyles(styles[styles.length - 1]);
    }
  } else if (styles instanceof Map) {
    startStyles = filterNonAnimatableStyles(styles);
  }
  return startStyles || endStyles ? new SpecialCasedStyles(element, startStyles, endStyles) : null;
}
var SpecialCasedStyles = class _SpecialCasedStyles {
  _element;
  _startStyles;
  _endStyles;
  static initialStylesByElement = /* @__PURE__ */ new WeakMap();
  _state = 0;
  _initialStyles;
  constructor(_element, _startStyles, _endStyles) {
    this._element = _element;
    this._startStyles = _startStyles;
    this._endStyles = _endStyles;
    let initialStyles = _SpecialCasedStyles.initialStylesByElement.get(_element);
    if (!initialStyles) {
      _SpecialCasedStyles.initialStylesByElement.set(_element, initialStyles = /* @__PURE__ */ new Map());
    }
    this._initialStyles = initialStyles;
  }
  start() {
    if (this._state < 1) {
      if (this._startStyles) {
        setStyles(this._element, this._startStyles, this._initialStyles);
      }
      this._state = 1;
    }
  }
  finish() {
    this.start();
    if (this._state < 2) {
      setStyles(this._element, this._initialStyles);
      if (this._endStyles) {
        setStyles(this._element, this._endStyles);
        this._endStyles = null;
      }
      this._state = 1;
    }
  }
  destroy() {
    this.finish();
    if (this._state < 3) {
      _SpecialCasedStyles.initialStylesByElement.delete(this._element);
      if (this._startStyles) {
        eraseStyles(this._element, this._startStyles);
        this._endStyles = null;
      }
      if (this._endStyles) {
        eraseStyles(this._element, this._endStyles);
        this._endStyles = null;
      }
      setStyles(this._element, this._initialStyles);
      this._state = 3;
    }
  }
};
function filterNonAnimatableStyles(styles) {
  let result = null;
  styles.forEach((val, prop) => {
    if (isNonAnimatableStyle(prop)) {
      result = result || /* @__PURE__ */ new Map();
      result.set(prop, val);
    }
  });
  return result;
}
function isNonAnimatableStyle(prop) {
  return prop === "display" || prop === "position";
}
var WebAnimationsPlayer = class {
  element;
  keyframes;
  options;
  _specialStyles;
  _onDoneFns = [];
  _onStartFns = [];
  _onDestroyFns = [];
  _duration;
  _delay;
  _initialized = false;
  _finished = false;
  _started = false;
  _destroyed = false;
  _finalKeyframe;
  _originalOnDoneFns = [];
  _originalOnStartFns = [];
  domPlayer = null;
  time = 0;
  parentPlayer = null;
  currentSnapshot = /* @__PURE__ */ new Map();
  constructor(element, keyframes, options, _specialStyles) {
    this.element = element;
    this.keyframes = keyframes;
    this.options = options;
    this._specialStyles = _specialStyles;
    this._duration = options["duration"];
    this._delay = options["delay"] || 0;
    this.time = this._duration + this._delay;
  }
  _onFinish() {
    if (!this._finished) {
      this._finished = true;
      this._onDoneFns.forEach((fn) => fn());
      this._onDoneFns = [];
    }
  }
  init() {
    if (!this._buildPlayer()) {
      return;
    }
    this._preparePlayerBeforeStart();
  }
  _buildPlayer() {
    if (this._initialized) return this.domPlayer;
    this._initialized = true;
    const keyframes = this.keyframes;
    const animation = this._triggerWebAnimation(this.element, keyframes, this.options);
    if (!animation) {
      this._onFinish();
      return null;
    }
    this.domPlayer = animation;
    this._finalKeyframe = keyframes.length ? keyframes[keyframes.length - 1] : /* @__PURE__ */ new Map();
    const onFinish = () => this._onFinish();
    animation.addEventListener("finish", onFinish);
    this.onDestroy(() => {
      animation.removeEventListener("finish", onFinish);
    });
    return animation;
  }
  _preparePlayerBeforeStart() {
    if (this._delay) {
      this._resetDomPlayerState();
    } else {
      this.domPlayer?.pause();
    }
  }
  _convertKeyframesToObject(keyframes) {
    const kfs = [];
    keyframes.forEach((frame) => {
      kfs.push(Object.fromEntries(frame));
    });
    return kfs;
  }
  _triggerWebAnimation(element, keyframes, options) {
    const keyframesObject = this._convertKeyframesToObject(keyframes);
    try {
      return element.animate(keyframesObject, options);
    } catch {
      return null;
    }
  }
  onStart(fn) {
    this._originalOnStartFns.push(fn);
    this._onStartFns.push(fn);
  }
  onDone(fn) {
    this._originalOnDoneFns.push(fn);
    this._onDoneFns.push(fn);
  }
  onDestroy(fn) {
    this._onDestroyFns.push(fn);
  }
  play() {
    const player = this._buildPlayer();
    if (!player) {
      return;
    }
    if (!this.hasStarted()) {
      this._onStartFns.forEach((fn) => fn());
      this._onStartFns = [];
      this._started = true;
      if (this._specialStyles) {
        this._specialStyles.start();
      }
    }
    player.play();
  }
  pause() {
    this.init();
    this.domPlayer?.pause();
  }
  finish() {
    this.init();
    if (!this.domPlayer) return;
    if (this._specialStyles) {
      this._specialStyles.finish();
    }
    this._onFinish();
    this.domPlayer.finish();
  }
  reset() {
    this._resetDomPlayerState();
    this._destroyed = false;
    this._finished = false;
    this._started = false;
    this._onStartFns = this._originalOnStartFns;
    this._onDoneFns = this._originalOnDoneFns;
  }
  _resetDomPlayerState() {
    this.domPlayer?.cancel();
  }
  restart() {
    this.reset();
    this.play();
  }
  hasStarted() {
    return this._started;
  }
  destroy() {
    if (!this._destroyed) {
      this._destroyed = true;
      this._resetDomPlayerState();
      this._onFinish();
      if (this._specialStyles) {
        this._specialStyles.destroy();
      }
      this._onDestroyFns.forEach((fn) => fn());
      this._onDestroyFns = [];
    }
  }
  setPosition(p) {
    if (!this.domPlayer) {
      this.init();
    }
    if (this.domPlayer) {
      this.domPlayer.currentTime = p * this.time;
    }
  }
  getPosition() {
    if (!this.domPlayer) {
      return this._initialized ? 1 : 0;
    }
    return +(this.domPlayer.currentTime ?? 0) / this.time;
  }
  get totalTime() {
    return this._delay + this._duration;
  }
  beforeDestroy() {
    const styles = /* @__PURE__ */ new Map();
    if (this.hasStarted()) {
      const finalKeyframe = this._finalKeyframe;
      finalKeyframe.forEach((val, prop) => {
        if (prop !== "offset") {
          styles.set(prop, this._finished ? val : computeStyle(this.element, prop));
        }
      });
    }
    this.currentSnapshot = styles;
  }
  triggerCallback(phaseName) {
    const methods = phaseName === "start" ? this._onStartFns : this._onDoneFns;
    methods.forEach((fn) => fn());
    methods.length = 0;
  }
};
var WebAnimationsDriver = class {
  validateStyleProperty(prop) {
    if (typeof ngDevMode === "undefined" || ngDevMode) {
      return validateStyleProperty(prop);
    }
    return true;
  }
  validateAnimatableStyleProperty(prop) {
    if (typeof ngDevMode === "undefined" || ngDevMode) {
      const cssProp = camelCaseToDashCase(prop);
      return validateWebAnimatableStyleProperty(cssProp);
    }
    return true;
  }
  containsElement(elm1, elm2) {
    return containsElement(elm1, elm2);
  }
  getParentElement(element) {
    return getParentElement(element);
  }
  query(element, selector, multi) {
    return invokeQuery(element, selector, multi);
  }
  computeStyle(element, prop, defaultValue) {
    return computeStyle(element, prop);
  }
  animate(element, keyframes, duration, delay, easing, previousPlayers = []) {
    const fill = delay == 0 ? "both" : "forwards";
    const playerOptions = {
      duration,
      delay,
      fill
    };
    if (easing) {
      playerOptions["easing"] = easing;
    }
    const previousStyles = /* @__PURE__ */ new Map();
    const previousWebAnimationPlayers = previousPlayers.filter((player) => player instanceof WebAnimationsPlayer);
    if (allowPreviousPlayerStylesMerge(duration, delay)) {
      previousWebAnimationPlayers.forEach((player) => {
        player.currentSnapshot.forEach((val, prop) => previousStyles.set(prop, val));
      });
    }
    let _keyframes = normalizeKeyframes(keyframes).map((styles) => new Map(styles));
    _keyframes = balancePreviousStylesIntoKeyframes(element, _keyframes, previousStyles);
    const specialStyles = packageNonAnimatableStyles(element, _keyframes);
    return new WebAnimationsPlayer(element, _keyframes, playerOptions, specialStyles);
  }
};
var ANIMATION_PREFIX = "@";
var DISABLE_ANIMATIONS_FLAG = "@.disabled";
var BaseAnimationRenderer = class {
  namespaceId;
  delegate;
  engine;
  _onDestroy;
  \u0275type = 0;
  constructor(namespaceId, delegate, engine, _onDestroy) {
    this.namespaceId = namespaceId;
    this.delegate = delegate;
    this.engine = engine;
    this._onDestroy = _onDestroy;
  }
  get data() {
    return this.delegate.data;
  }
  destroyNode(node) {
    this.delegate.destroyNode?.(node);
  }
  destroy() {
    this.engine.destroy(this.namespaceId, this.delegate);
    this.engine.afterFlushAnimationsDone(() => {
      queueMicrotask(() => {
        this.delegate.destroy();
      });
    });
    this._onDestroy?.();
  }
  createElement(name, namespace) {
    return this.delegate.createElement(name, namespace);
  }
  createComment(value) {
    return this.delegate.createComment(value);
  }
  createText(value) {
    return this.delegate.createText(value);
  }
  appendChild(parent, newChild) {
    this.delegate.appendChild(parent, newChild);
    this.engine.onInsert(this.namespaceId, newChild, parent, false);
  }
  insertBefore(parent, newChild, refChild, isMove = true) {
    this.delegate.insertBefore(parent, newChild, refChild);
    this.engine.onInsert(this.namespaceId, newChild, parent, isMove);
  }
  removeChild(parent, oldChild, isHostElement, requireSynchronousElementRemoval) {
    if (requireSynchronousElementRemoval) {
      this.delegate.removeChild(parent, oldChild, isHostElement, requireSynchronousElementRemoval);
      return;
    }
    if (this.parentNode(oldChild)) {
      this.engine.onRemove(this.namespaceId, oldChild, this.delegate);
    }
  }
  selectRootElement(selectorOrNode, preserveContent) {
    return this.delegate.selectRootElement(selectorOrNode, preserveContent);
  }
  parentNode(node) {
    return this.delegate.parentNode(node);
  }
  nextSibling(node) {
    return this.delegate.nextSibling(node);
  }
  setAttribute(el, name, value, namespace) {
    this.delegate.setAttribute(el, name, value, namespace);
  }
  removeAttribute(el, name, namespace) {
    this.delegate.removeAttribute(el, name, namespace);
  }
  addClass(el, name) {
    this.delegate.addClass(el, name);
  }
  removeClass(el, name) {
    this.delegate.removeClass(el, name);
  }
  setStyle(el, style2, value, flags) {
    this.delegate.setStyle(el, style2, value, flags);
  }
  removeStyle(el, style2, flags) {
    this.delegate.removeStyle(el, style2, flags);
  }
  setProperty(el, name, value) {
    if (name.charAt(0) == ANIMATION_PREFIX && name == DISABLE_ANIMATIONS_FLAG) {
      this.disableAnimations(el, !!value);
    } else {
      this.delegate.setProperty(el, name, value);
    }
  }
  setValue(node, value) {
    this.delegate.setValue(node, value);
  }
  listen(target, eventName, callback, options) {
    return this.delegate.listen(target, eventName, callback, options);
  }
  disableAnimations(element, value) {
    this.engine.disableAnimations(element, value);
  }
};
var AnimationRenderer = class extends BaseAnimationRenderer {
  factory;
  constructor(factory, namespaceId, delegate, engine, onDestroy) {
    super(namespaceId, delegate, engine, onDestroy);
    this.factory = factory;
    this.namespaceId = namespaceId;
  }
  setProperty(el, name, value) {
    if (name.charAt(0) == ANIMATION_PREFIX) {
      if (name.charAt(1) == "." && name == DISABLE_ANIMATIONS_FLAG) {
        value = value === void 0 ? true : !!value;
        this.disableAnimations(el, value);
      } else {
        this.engine.process(this.namespaceId, el, name.slice(1), value);
      }
    } else {
      this.delegate.setProperty(el, name, value);
    }
  }
  listen(target, eventName, callback, options) {
    if (eventName.charAt(0) == ANIMATION_PREFIX) {
      const element = resolveElementFromTarget(target);
      let name = eventName.slice(1);
      let phase = "";
      if (name.charAt(0) != ANIMATION_PREFIX) {
        [name, phase] = parseTriggerCallbackName(name);
      }
      return this.engine.listen(this.namespaceId, element, name, phase, (event) => {
        const countId = event["_data"] || -1;
        this.factory.scheduleListenerCallback(countId, callback, event);
      });
    }
    return this.delegate.listen(target, eventName, callback, options);
  }
};
function resolveElementFromTarget(target) {
  switch (target) {
    case "body":
      return document.body;
    case "document":
      return document;
    case "window":
      return window;
    default:
      return target;
  }
}
function parseTriggerCallbackName(triggerName) {
  const dotIndex = triggerName.indexOf(".");
  const trigger = triggerName.substring(0, dotIndex);
  const phase = triggerName.slice(dotIndex + 1);
  return [trigger, phase];
}
var AnimationRendererFactory = class {
  delegate;
  engine;
  _zone;
  _currentId = 0;
  _microtaskId = 1;
  _animationCallbacksBuffer = [];
  _rendererCache = /* @__PURE__ */ new Map();
  _cdRecurDepth = 0;
  constructor(delegate, engine, _zone) {
    this.delegate = delegate;
    this.engine = engine;
    this._zone = _zone;
    engine.onRemovalComplete = (element, delegate2) => {
      delegate2?.removeChild(null, element);
    };
  }
  createRenderer(hostElement, type) {
    const EMPTY_NAMESPACE_ID = "";
    const delegate = this.delegate.createRenderer(hostElement, type);
    if (!hostElement || !type?.data?.["animation"]) {
      const cache = this._rendererCache;
      let renderer = cache.get(delegate);
      if (!renderer) {
        const onRendererDestroy = () => cache.delete(delegate);
        renderer = new BaseAnimationRenderer(EMPTY_NAMESPACE_ID, delegate, this.engine, onRendererDestroy);
        cache.set(delegate, renderer);
      }
      return renderer;
    }
    const componentId = type.id;
    const namespaceId = type.id + "-" + this._currentId;
    this._currentId++;
    this.engine.register(namespaceId, hostElement);
    const registerTrigger = (trigger) => {
      if (Array.isArray(trigger)) {
        trigger.forEach(registerTrigger);
      } else {
        this.engine.registerTrigger(componentId, namespaceId, hostElement, trigger.name, trigger);
      }
    };
    const animationTriggers = type.data["animation"];
    animationTriggers.forEach(registerTrigger);
    return new AnimationRenderer(this, namespaceId, delegate, this.engine);
  }
  begin() {
    this._cdRecurDepth++;
    if (this.delegate.begin) {
      this.delegate.begin();
    }
  }
  _scheduleCountTask() {
    queueMicrotask(() => {
      this._microtaskId++;
    });
  }
  scheduleListenerCallback(count, fn, data) {
    if (count >= 0 && count < this._microtaskId) {
      this._zone.run(() => fn(data));
      return;
    }
    const animationCallbacksBuffer = this._animationCallbacksBuffer;
    if (animationCallbacksBuffer.length == 0) {
      queueMicrotask(() => {
        this._zone.run(() => {
          animationCallbacksBuffer.forEach((tuple) => {
            const [fn2, data2] = tuple;
            fn2(data2);
          });
          this._animationCallbacksBuffer = [];
        });
      });
    }
    animationCallbacksBuffer.push([fn, data]);
  }
  end() {
    this._cdRecurDepth--;
    if (this._cdRecurDepth == 0) {
      this._zone.runOutsideAngular(() => {
        this._scheduleCountTask();
        this.engine.flush(this._microtaskId);
      });
    }
    if (this.delegate.end) {
      this.delegate.end();
    }
  }
  whenRenderingDone() {
    return this.engine.whenRenderingDone();
  }
  componentReplaced(componentId) {
    this.engine.flush();
    this.delegate.componentReplaced?.(componentId);
  }
};

// node_modules/@angular/platform-browser/fesm2022/animations.mjs
/**
 * @license Angular v21.2.25
 * (c) 2010-2026 Google LLC. https://angular.dev/
 * License: MIT
 */
var InjectableAnimationEngine = class _InjectableAnimationEngine extends AnimationEngine {
  constructor(doc, driver, normalizer) {
    super(doc, driver, normalizer);
  }
  ngOnDestroy() {
    this.flush();
  }
  static \u0275fac = function InjectableAnimationEngine_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _InjectableAnimationEngine)(\u0275\u0275inject(DOCUMENT), \u0275\u0275inject(AnimationDriver), \u0275\u0275inject(AnimationStyleNormalizer));
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({
    token: _InjectableAnimationEngine,
    factory: _InjectableAnimationEngine.\u0275fac
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(InjectableAnimationEngine, [{
    type: Injectable
  }], () => [{
    type: Document,
    decorators: [{
      type: Inject,
      args: [DOCUMENT]
    }]
  }, {
    type: AnimationDriver
  }, {
    type: AnimationStyleNormalizer
  }], null);
})();
function instantiateDefaultStyleNormalizer() {
  return new WebAnimationsStyleNormalizer();
}
function instantiateRendererFactory() {
  return new AnimationRendererFactory(inject(DomRendererFactory2), inject(AnimationEngine), inject(NgZone));
}
var SHARED_ANIMATION_PROVIDERS = [{
  provide: AnimationStyleNormalizer,
  useFactory: instantiateDefaultStyleNormalizer
}, {
  provide: AnimationEngine,
  useClass: InjectableAnimationEngine
}, {
  provide: RendererFactory2,
  useFactory: instantiateRendererFactory
}];
var BROWSER_NOOP_ANIMATIONS_PROVIDERS = [{
  provide: AnimationDriver,
  useClass: NoopAnimationDriver
}, {
  provide: ANIMATION_MODULE_TYPE,
  useValue: "NoopAnimations"
}, ...SHARED_ANIMATION_PROVIDERS];
var BROWSER_ANIMATIONS_PROVIDERS = [{
  provide: AnimationDriver,
  useFactory: () => false ? new NoopAnimationDriver() : new WebAnimationsDriver()
}, {
  provide: ANIMATION_MODULE_TYPE,
  useFactory: () => false ? "NoopAnimations" : "BrowserAnimations"
}, ...SHARED_ANIMATION_PROVIDERS];
var BrowserAnimationsModule = class _BrowserAnimationsModule {
  static withConfig(config) {
    return {
      ngModule: _BrowserAnimationsModule,
      providers: config.disableAnimations ? BROWSER_NOOP_ANIMATIONS_PROVIDERS : BROWSER_ANIMATIONS_PROVIDERS
    };
  }
  static \u0275fac = function BrowserAnimationsModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _BrowserAnimationsModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: _BrowserAnimationsModule,
    exports: [BrowserModule]
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({
    providers: BROWSER_ANIMATIONS_PROVIDERS,
    imports: [BrowserModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(BrowserAnimationsModule, [{
    type: NgModule,
    args: [{
      exports: [BrowserModule],
      providers: BROWSER_ANIMATIONS_PROVIDERS
    }]
  }], null, null);
})();
function provideAnimations() {
  performanceMarkFeature("NgEagerAnimations");
  return [...BROWSER_ANIMATIONS_PROVIDERS];
}
var NoopAnimationsModule = class _NoopAnimationsModule {
  static \u0275fac = function NoopAnimationsModule_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _NoopAnimationsModule)();
  };
  static \u0275mod = /* @__PURE__ */ \u0275\u0275defineNgModule({
    type: _NoopAnimationsModule,
    exports: [BrowserModule]
  });
  static \u0275inj = /* @__PURE__ */ \u0275\u0275defineInjector({
    providers: BROWSER_NOOP_ANIMATIONS_PROVIDERS,
    imports: [BrowserModule]
  });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(NoopAnimationsModule, [{
    type: NgModule,
    args: [{
      exports: [BrowserModule],
      providers: BROWSER_NOOP_ANIMATIONS_PROVIDERS
    }]
  }], null, null);
})();

// src/app/features/shared/services/viewport.service.ts
var ViewportService = class _ViewportService {
  phone = signal(false, ...ngDevMode ? [{ debugName: "phone" }] : (
    /* istanbul ignore next */
    []
  ));
  constructor() {
    if (typeof window === "undefined" || !window.matchMedia)
      return;
    const mq = window.matchMedia("(max-width: 767.98px)");
    this.phone.set(mq.matches);
    mq.addEventListener("change", (e) => this.phone.set(e.matches));
  }
  static \u0275fac = function ViewportService_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _ViewportService)();
  };
  static \u0275prov = /* @__PURE__ */ \u0275\u0275defineInjectable({ token: _ViewportService, factory: _ViewportService.\u0275fac, providedIn: "root" });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(ViewportService, [{
    type: Injectable,
    args: [{ providedIn: "root" }]
  }], () => [], null);
})();

// src/app/features/shared/layout/header/header.ts
var _c0 = (a0) => [a0];
var _forTrack0 = ($index, $item) => $item.path;
function Header_For_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 18);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const l_r1 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275classMap(ctx_r1.solid() ? "text-ink hover:bg-forest-900/5" : "text-white hover:bg-white/15");
    \u0275\u0275property("routerLink", l_r1.path);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(l_r1.label);
  }
}
function Header_For_27_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 19);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.cart.count());
  }
}
function Header_For_27_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275conditionalCreate(0, Header_For_27_Conditional_0_Template, 2, 1, "span", 19);
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275conditional(ctx_r1.cart.count() > 0 ? 0 : -1);
  }
}
var Header = class _Header {
  cart = inject(CartService);
  vp = inject(ViewportService);
  router = inject(Router);
  menu = inject(MenuService);
  base = this.menu.base;
  hotel = this.menu.hotel;
  links = computed(() => [
    { label: "Menu", path: `${this.base()}/menu`, icon: "fa-utensils" },
    { label: "My orders", path: `${this.base()}/orders`, icon: "fa-bell-concierge" },
    { label: "Bill", path: `${this.base()}/bill`, icon: "fa-receipt" }
  ], ...ngDevMode ? [{ debugName: "links" }] : (
    /* istanbul ignore next */
    []
  ));
  scrolled = signal(false, ...ngDevMode ? [{ debugName: "scrolled" }] : (
    /* istanbul ignore next */
    []
  ));
  mobileOpen = signal(false, ...ngDevMode ? [{ debugName: "mobileOpen" }] : (
    /* istanbul ignore next */
    []
  ));
  url = signal(this.router.url, ...ngDevMode ? [{ debugName: "url" }] : (
    /* istanbul ignore next */
    []
  ));
  isHome = computed(() => /^\/h\/[^/?#]+\/?(\?.*)?(#.*)?$/.test(this.url()), ...ngDevMode ? [{ debugName: "isHome" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Transparent over the hero, white everywhere else. */
  solid = computed(() => this.vp.phone() || this.scrolled() || !this.isHome() || this.mobileOpen(), ...ngDevMode ? [{ debugName: "solid" }] : (
    /* istanbul ignore next */
    []
  ));
  constructor() {
    this.router.events.pipe(filter((e) => e instanceof NavigationEnd)).subscribe((e) => {
      this.url.set(e.urlAfterRedirects);
      this.mobileOpen.set(false);
    });
  }
  onScroll() {
    this.scrolled.set(window.scrollY > 24);
  }
  static \u0275fac = function Header_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Header)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Header, selectors: [["app-header"]], hostBindings: function Header_HostBindings(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275listener("scroll", function Header_scroll_HostBindingHandler() {
        return ctx.onScroll();
      }, \u0275\u0275resolveWindow);
    }
  }, decls: 28, vars: 12, consts: [[1, "fixed", "inset-x-0", "top-0", "z-40", "pt-[env(safe-area-inset-top)]", "transition-colors", "duration-300", "md:pt-0", "print:hidden"], [1, "mx-auto", "flex", "h-14", "max-w-7xl", "items-center", "gap-3", "px-4", "sm:px-8", "md:h-16"], ["aria-label", "Book Your Order home", 1, "flex", "items-center", "gap-2.5", 3, "routerLink"], ["src", "images/logo.svg", "alt", "", "width", "36", "height", "36", 1, "h-9", "w-9"], [1, "min-w-0", "font-display", "text-[1.05rem]", "font-extrabold", "leading-none", "tracking-tight"], [1, "block", "max-w-[11rem]", "truncate", "md:hidden"], [1, "hidden", "md:inline"], [1, "mt-1", "block", "text-[11px]", "font-medium", "tracking-normal", "opacity-70"], [1, "md:hidden"], [1, "fa-solid", "fa-chair", "mr-1", "text-marigold-500"], ["aria-label", "Main", 1, "ml-8", "hidden", "items-center", "gap-1", "md:flex"], ["routerLinkActive", "!bg-marigold-400 !text-forest-950", 1, "rounded-full", "px-4", "py-2", "text-sm", "font-semibold", "transition-colors", 3, "routerLink", "class"], [1, "ml-auto", "flex", "items-center", "gap-2"], ["title", "You are seated at this table", 1, "hidden", "items-center", "gap-2", "rounded-full", "px-3.5", "py-2", "text-sm", "font-semibold", "sm:inline-flex"], [1, "fa-solid", "fa-chair", "text-marigold-500"], ["type", "button", 1, "relative", "flex", "h-10", "items-center", "gap-2", "rounded-full", "bg-marigold-400", "px-3.5", "text-sm", "font-bold", "md:h-11", "md:px-4", "text-forest-950", "shadow-sm", "transition", "hover:bg-marigold-300", 3, "click"], [1, "fa-solid", "fa-bag-shopping"], [1, "hidden", "sm:inline"], ["routerLinkActive", "!bg-marigold-400 !text-forest-950", 1, "rounded-full", "px-4", "py-2", "text-sm", "font-semibold", "transition-colors", 3, "routerLink"], [1, "bump", "absolute", "-right-1", "-top-1", "grid", "h-5", "min-w-5", "place-items-center", "rounded-full", "bg-chili-500", "px-1", "text-[11px]", "font-bold", "text-white"]], template: function Header_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "header", 0)(1, "div", 1)(2, "a", 2);
      \u0275\u0275element(3, "img", 3);
      \u0275\u0275elementStart(4, "span", 4)(5, "span", 5);
      \u0275\u0275text(6);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "span", 6);
      \u0275\u0275text(8, "Book Your Order");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(9, "span", 7)(10, "span", 8);
      \u0275\u0275element(11, "i", 9);
      \u0275\u0275text(12);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(13, "span", 6);
      \u0275\u0275text(14);
      \u0275\u0275elementEnd()()()();
      \u0275\u0275elementStart(15, "nav", 10);
      \u0275\u0275repeaterCreate(16, Header_For_17_Template, 2, 4, "a", 11, _forTrack0);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(18, "div", 12)(19, "span", 13);
      \u0275\u0275element(20, "i", 14);
      \u0275\u0275text(21);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(22, "button", 15);
      \u0275\u0275listener("click", function Header_Template_button_click_22_listener() {
        return ctx.cart.open();
      });
      \u0275\u0275element(23, "i", 16);
      \u0275\u0275elementStart(24, "span", 17);
      \u0275\u0275text(25, "Your order");
      \u0275\u0275elementEnd();
      \u0275\u0275repeaterCreate(26, Header_For_27_Template, 1, 1, null, null, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()()()();
    }
    if (rf & 2) {
      \u0275\u0275classMap(ctx.solid() ? "border-b border-line bg-white/95 text-ink shadow-sm backdrop-blur" : "border-b border-transparent text-white");
      \u0275\u0275advance(2);
      \u0275\u0275property("routerLink", ctx.base());
      \u0275\u0275advance(4);
      \u0275\u0275textInterpolate(ctx.hotel().name || "Book Your Order");
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate1("Table ", ctx.cart.table());
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate(ctx.hotel().name);
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.links());
      \u0275\u0275advance(3);
      \u0275\u0275classMap(ctx.solid() ? "bg-forest-900/5 text-forest-900" : "bg-white/15 text-white");
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" Table ", ctx.cart.table(), " ");
      \u0275\u0275advance();
      \u0275\u0275attribute("aria-label", "Open your order, " + ctx.cart.count() + " items");
      \u0275\u0275advance(4);
      \u0275\u0275repeater(\u0275\u0275pureFunction1(10, _c0, ctx.cart.lastAdded()));
    }
  }, dependencies: [RouterLink, RouterLinkActive], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Header, [{
    type: Component,
    args: [{ selector: "app-header", imports: [RouterLink, RouterLinkActive], template: `<header
  class="fixed inset-x-0 top-0 z-40 pt-[env(safe-area-inset-top)] transition-colors duration-300 md:pt-0 print:hidden"
  [class]="solid() ? 'border-b border-line bg-white/95 text-ink shadow-sm backdrop-blur' : 'border-b border-transparent text-white'"
>
  <div class="mx-auto flex h-14 max-w-7xl items-center gap-3 px-4 sm:px-8 md:h-16">
    <a [routerLink]="base()" class="flex items-center gap-2.5" aria-label="Book Your Order home">
      <img src="images/logo.svg" alt="" class="h-9 w-9" width="36" height="36" />
      <span class="min-w-0 font-display text-[1.05rem] font-extrabold leading-none tracking-tight">
        <span class="block max-w-[11rem] truncate md:hidden">{{ hotel().name || 'Book Your Order' }}</span>
        <span class="hidden md:inline">Book Your Order</span>
        <span class="mt-1 block text-[11px] font-medium tracking-normal opacity-70">
          <span class="md:hidden"><i class="fa-solid fa-chair mr-1 text-marigold-500"></i>Table {{ cart.table() }}</span>
          <span class="hidden md:inline">{{ hotel().name }}</span>
        </span>
      </span>
    </a>

    <nav class="ml-8 hidden items-center gap-1 md:flex" aria-label="Main">
      @for (l of links(); track l.path) {
        <a
          [routerLink]="l.path"
          routerLinkActive="!bg-marigold-400 !text-forest-950"
          class="rounded-full px-4 py-2 text-sm font-semibold transition-colors"
          [class]="solid() ? 'text-ink hover:bg-forest-900/5' : 'text-white hover:bg-white/15'"
        >{{ l.label }}</a>
      }
    </nav>

    <div class="ml-auto flex items-center gap-2">
      <span
        class="hidden items-center gap-2 rounded-full px-3.5 py-2 text-sm font-semibold sm:inline-flex"
        [class]="solid() ? 'bg-forest-900/5 text-forest-900' : 'bg-white/15 text-white'"
        title="You are seated at this table"
      >
        <i class="fa-solid fa-chair text-marigold-500"></i>
        Table {{ cart.table() }}
      </span>

      <button
        type="button"
        (click)="cart.open()"
        class="relative flex h-10 items-center gap-2 rounded-full bg-marigold-400 px-3.5 text-sm font-bold md:h-11 md:px-4 text-forest-950 shadow-sm transition hover:bg-marigold-300"
        [attr.aria-label]="'Open your order, ' + cart.count() + ' items'"
      >
        <i class="fa-solid fa-bag-shopping"></i>
        <span class="hidden sm:inline">Your order</span>
        @for (n of [cart.lastAdded()]; track n) {
          @if (cart.count() > 0) {
            <span class="bump absolute -right-1 -top-1 grid h-5 min-w-5 place-items-center rounded-full bg-chili-500 px-1 text-[11px] font-bold text-white">{{ cart.count() }}</span>
          }
        }
      </button>

    </div>
  </div>

</header>
` }]
  }], () => [], { onScroll: [{
    type: HostListener,
    args: ["window:scroll"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Header, { className: "Header", filePath: "src/app/features/shared/layout/header/header.ts", lineNumber: 13 });
})();

// src/app/features/shared/layout/footer/footer.ts
var Footer = class _Footer {
  year = signal((/* @__PURE__ */ new Date()).getFullYear(), ...ngDevMode ? [{ debugName: "year" }] : (
    /* istanbul ignore next */
    []
  ));
  menu = inject(MenuService);
  hotel = this.menu.hotel;
  base = this.menu.base;
  static \u0275fac = function Footer_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Footer)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Footer, selectors: [["app-footer"]], decls: 35, vars: 8, consts: [[1, "bg-forest-950", "text-white/80", "print:hidden"], [1, "mx-auto", "grid", "max-w-7xl", "gap-10", "px-5", "py-12", "sm:px-8", "md:grid-cols-[1.4fr_1fr_1fr]"], [1, "flex", "items-center", "gap-2.5", "text-white"], ["src", "images/logo.svg", "alt", "", "width", "36", "height", "36", 1, "h-9", "w-9"], [1, "font-display", "text-lg", "font-extrabold"], [1, "mt-4", "max-w-sm", "text-sm", "leading-relaxed"], [1, "font-display", "text-base", "font-bold", "text-white"], [1, "mt-3", "text-sm", "not-italic", "leading-relaxed"], [1, "underline", "decoration-white/30", "underline-offset-4", "hover:text-white", 3, "href"], [1, "mt-3", "space-y-2", "text-sm"], [1, "hover:text-white", 3, "routerLink"], ["routerLink", "/staff/login", 1, "hover:text-white"], [1, "border-t", "border-white/10", "px-5", "py-4", "text-center", "text-xs", "text-white/55", "sm:px-8"]], template: function Footer_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "footer", 0)(1, "div", 1)(2, "div")(3, "div", 2);
      \u0275\u0275element(4, "img", 3);
      \u0275\u0275elementStart(5, "span", 4);
      \u0275\u0275text(6, "Book Your Order");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(7, "p", 5);
      \u0275\u0275text(8, " Scan the QR on your table, pick your dishes and order. The counter gets it instantly and the kitchen starts cooking. ");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "div")(10, "h3", 6);
      \u0275\u0275text(11);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(12, "address", 7);
      \u0275\u0275text(13);
      \u0275\u0275element(14, "br");
      \u0275\u0275elementStart(15, "a", 8);
      \u0275\u0275text(16);
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(17, "div")(18, "h3", 6);
      \u0275\u0275text(19, "Quick links");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "ul", 9)(21, "li")(22, "a", 10);
      \u0275\u0275text(23, "Menu");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(24, "li")(25, "a", 10);
      \u0275\u0275text(26, "My orders");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(27, "li")(28, "a", 10);
      \u0275\u0275text(29, "Bill and payment");
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(30, "li")(31, "a", 11);
      \u0275\u0275text(32, "Staff sign in");
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275elementStart(33, "div", 12);
      \u0275\u0275text(34);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(11);
      \u0275\u0275textInterpolate(ctx.hotel().name);
      \u0275\u0275advance(2);
      \u0275\u0275textInterpolate1(" ", ctx.hotel().address);
      \u0275\u0275advance(2);
      \u0275\u0275property("href", "tel:" + ctx.hotel().phone, \u0275\u0275sanitizeUrl);
      \u0275\u0275advance();
      \u0275\u0275textInterpolate(ctx.hotel().phone);
      \u0275\u0275advance(6);
      \u0275\u0275property("routerLink", ctx.base() + "/menu");
      \u0275\u0275advance(3);
      \u0275\u0275property("routerLink", ctx.base() + "/orders");
      \u0275\u0275advance(3);
      \u0275\u0275property("routerLink", ctx.base() + "/bill");
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate1(" \xA9 ", ctx.year(), " Book Your Order. Prices include a 5% GST charged on the bill. ");
    }
  }, dependencies: [RouterLink], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Footer, [{
    type: Component,
    args: [{ selector: "app-footer", imports: [RouterLink], template: `<footer class="bg-forest-950 text-white/80 print:hidden">
  <div class="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-8 md:grid-cols-[1.4fr_1fr_1fr]">
    <div>
      <div class="flex items-center gap-2.5 text-white">
        <img src="images/logo.svg" alt="" class="h-9 w-9" width="36" height="36" />
        <span class="font-display text-lg font-extrabold">Book Your Order</span>
      </div>
      <p class="mt-4 max-w-sm text-sm leading-relaxed">
        Scan the QR on your table, pick your dishes and order. The counter gets it instantly and the kitchen starts cooking.
      </p>
    </div>
    <div>
      <h3 class="font-display text-base font-bold text-white">{{ hotel().name }}</h3>
      <address class="mt-3 text-sm not-italic leading-relaxed">
        {{ hotel().address }}<br />
        <a [href]="'tel:' + hotel().phone" class="underline decoration-white/30 underline-offset-4 hover:text-white">{{ hotel().phone }}</a>
      </address>
    </div>
    <div>
      <h3 class="font-display text-base font-bold text-white">Quick links</h3>
      <ul class="mt-3 space-y-2 text-sm">
        <li><a [routerLink]="base() + '/menu'" class="hover:text-white">Menu</a></li>
        <li><a [routerLink]="base() + '/orders'" class="hover:text-white">My orders</a></li>
        <li><a [routerLink]="base() + '/bill'" class="hover:text-white">Bill and payment</a></li>
        <li><a routerLink="/staff/login" class="hover:text-white">Staff sign in</a></li>
      </ul>
    </div>
  </div>
  <div class="border-t border-white/10 px-5 py-4 text-center text-xs text-white/55 sm:px-8">
    &copy; {{ year() }} Book Your Order. Prices include a 5% GST charged on the bill.
  </div>
</footer>
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Footer, { className: "Footer", filePath: "src/app/features/shared/layout/footer/footer.ts", lineNumber: 10 });
})();

// src/app/features/customer/components/cart-drawer/cart-drawer.ts
var _c02 = ["closeBtn"];
var _forTrack02 = ($index, $item) => $item.id + $item.p;
var _forTrack1 = ($index, $item) => $item.id;
var _forTrack2 = ($index, $item) => $item.number;
function CartDrawer_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 9)(1, "div");
    \u0275\u0275element(2, "img", 10);
    \u0275\u0275elementStart(3, "h3", 11);
    \u0275\u0275text(4, "Nothing here yet");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 12);
    \u0275\u0275text(6, "Add a few dishes from the menu and they will show up here.");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "a", 13);
    \u0275\u0275listener("click", function CartDrawer_Conditional_12_Template_a_click_7_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cart.close());
    });
    \u0275\u0275text(8, "Browse the menu");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(7);
    \u0275\u0275property("routerLink", ctx_r1.base() + "/menu");
  }
}
function CartDrawer_Conditional_13_For_3_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 44);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const l_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(l_r4.portion.label);
  }
}
function CartDrawer_Conditional_13_For_3_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 6);
    \u0275\u0275text(1);
    \u0275\u0275pipe(2, "currency");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const l_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1("", \u0275\u0275pipeBind4(2, 1, l_r4.portion.price, "INR", "symbol-narrow", "1.0-0"), " each");
  }
}
function CartDrawer_Conditional_13_For_3_Conditional_9_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 45);
    \u0275\u0275element(1, "i", 48);
    \u0275\u0275text(2, "Currently unavailable");
    \u0275\u0275elementEnd();
  }
}
function CartDrawer_Conditional_13_For_3_Conditional_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 49);
    \u0275\u0275listener("click", function CartDrawer_Conditional_13_For_3_Conditional_10_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r5);
      const l_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.cart.remove(l_r4.id, l_r4.p));
    });
    \u0275\u0275element(1, "i", 50);
    \u0275\u0275text(2, " Remove");
    \u0275\u0275elementEnd();
  }
}
function CartDrawer_Conditional_13_For_3_Conditional_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 47)(1, "div", 51)(2, "button", 52);
    \u0275\u0275listener("click", function CartDrawer_Conditional_13_For_3_Conditional_11_Template_button_click_2_listener() {
      \u0275\u0275restoreView(_r6);
      const l_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.cart.dec(l_r4.id, l_r4.p));
    });
    \u0275\u0275element(3, "i", 53);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span", 54);
    \u0275\u0275text(5);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "button", 52);
    \u0275\u0275listener("click", function CartDrawer_Conditional_13_For_3_Conditional_11_Template_button_click_6_listener() {
      \u0275\u0275restoreView(_r6);
      const l_r4 = \u0275\u0275nextContext().$implicit;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.cart.inc(l_r4.id, l_r4.p));
    });
    \u0275\u0275element(7, "i", 55);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "p", 56);
    \u0275\u0275text(9);
    \u0275\u0275pipe(10, "currency");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const l_r4 = \u0275\u0275nextContext().$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275attribute("aria-label", "Remove one " + l_r4.dish.name);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(l_r4.qty);
    \u0275\u0275advance();
    \u0275\u0275attribute("aria-label", "Add one more " + l_r4.dish.name);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind4(10, 4, l_r4.portion.price * l_r4.qty, "INR", "symbol-narrow", "1.0-0"));
  }
}
function CartDrawer_Conditional_13_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 38);
    \u0275\u0275element(1, "img", 39);
    \u0275\u0275elementStart(2, "div", 40)(3, "p", 41);
    \u0275\u0275element(4, "span", 42);
    \u0275\u0275elementStart(5, "span", 43);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, CartDrawer_Conditional_13_For_3_Conditional_7_Template, 2, 1, "span", 44);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(8, CartDrawer_Conditional_13_For_3_Conditional_8_Template, 3, 6, "p", 6)(9, CartDrawer_Conditional_13_For_3_Conditional_9_Template, 3, 0, "p", 45);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(10, CartDrawer_Conditional_13_For_3_Conditional_10_Template, 3, 0, "button", 46)(11, CartDrawer_Conditional_13_For_3_Conditional_11_Template, 11, 9, "div", 47);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const l_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classProp("opacity-60", !l_r4.dish.available);
    \u0275\u0275advance();
    \u0275\u0275classProp("grayscale", !l_r4.dish.available);
    \u0275\u0275property("src", ctx_r1.image(l_r4.dish), \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(3);
    \u0275\u0275classMap(l_r4.dish.veg ? "bg-leaf" : "bg-red-700");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(l_r4.dish.name);
    \u0275\u0275advance();
    \u0275\u0275conditional(l_r4.dish.portions.length > 1 || l_r4.portion.label !== "Regular" ? 7 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(l_r4.dish.available ? 8 : 9);
    \u0275\u0275advance(2);
    \u0275\u0275conditional(!l_r4.dish.available ? 10 : 11);
  }
}
function CartDrawer_Conditional_13_Conditional_8_For_5_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 60);
    \u0275\u0275listener("click", function CartDrawer_Conditional_13_Conditional_8_For_5_Template_button_click_0_listener() {
      const d_r8 = \u0275\u0275restoreView(_r7).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.cart.add(d_r8.id, ctx_r1.firstPortion(d_r8)));
    });
    \u0275\u0275element(1, "i", 55);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r8 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", d_r8.name, " ");
  }
}
function CartDrawer_Conditional_13_Conditional_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 20)(1, "p", 57);
    \u0275\u0275text(2, "Goes well with your order");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div", 58);
    \u0275\u0275repeaterCreate(4, CartDrawer_Conditional_13_Conditional_8_For_5_Template, 3, 1, "button", 59, _forTrack1);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r1.suggestions());
  }
}
function CartDrawer_Conditional_13_Conditional_14_For_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 64);
    \u0275\u0275listener("click", function CartDrawer_Conditional_13_Conditional_14_For_4_Template_button_click_0_listener() {
      const t_r10 = \u0275\u0275restoreView(_r9).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.cart.setTable(t_r10.number));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const t_r10 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(t_r10.number);
  }
}
function CartDrawer_Conditional_13_Conditional_14_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 61);
    \u0275\u0275text(1, "Choose your table number");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(2, "div", 62);
    \u0275\u0275repeaterCreate(3, CartDrawer_Conditional_13_Conditional_14_For_4_Template, 2, 1, "button", 63, _forTrack2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.tableList());
  }
}
function CartDrawer_Conditional_13_Conditional_19_For_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 69);
    \u0275\u0275listener("click", function CartDrawer_Conditional_13_Conditional_19_For_6_Template_button_click_0_listener() {
      const n_r12 = \u0275\u0275restoreView(_r11).$implicit;
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.me.update({ seat: ctx_r1.me.guest().seat === n_r12 ? null : n_r12 }));
    });
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const n_r12 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275classMap(ctx_r1.me.guest().seat === n_r12 ? "border-forest-900 bg-forest-900 text-white" : "border-line hover:border-forest-700");
    \u0275\u0275attribute("aria-checked", ctx_r1.me.guest().seat === n_r12);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(n_r12);
  }
}
function CartDrawer_Conditional_13_Conditional_19_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 65);
    \u0275\u0275text(1, "Your seat ");
    \u0275\u0275elementStart(2, "span", 66);
    \u0275\u0275text(3, "(optional)");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(4, "div", 67);
    \u0275\u0275repeaterCreate(5, CartDrawer_Conditional_13_Conditional_19_For_6_Template, 2, 4, "button", 68, \u0275\u0275repeaterTrackByIdentity);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(5);
    \u0275\u0275repeater(ctx_r1.seats());
  }
}
function CartDrawer_Conditional_13_Conditional_20_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 25);
    \u0275\u0275element(1, "i", 70);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2(" You already have ", ctx_r1.existing(), " ", ctx_r1.existing() === 1 ? "item" : "items", " on the bill. This goes to the kitchen as a new order for you. ");
  }
}
function CartDrawer_Conditional_13_Conditional_21_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 26);
    \u0275\u0275element(1, "i", 71);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("Also at this table: ", ctx_r1.others().length, " other ", ctx_r1.others().length === 1 ? "guest" : "guests");
  }
}
function CartDrawer_Conditional_13_Conditional_42_Template(rf, ctx) {
  if (rf & 1) {
    const _r13 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "p", 33);
    \u0275\u0275element(1, "i", 72);
    \u0275\u0275text(2);
    \u0275\u0275elementStart(3, "button", 73);
    \u0275\u0275listener("click", function CartDrawer_Conditional_13_Conditional_42_Template_button_click_3_listener() {
      \u0275\u0275restoreView(_r13);
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.cart.removeUnavailable());
    });
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275text(5, " to place your order. ");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", ctx_r1.cart.unavailable().length === 1 ? "One dish is" : "Some dishes are", " currently unavailable. ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Remove ", ctx_r1.cart.unavailable().length === 1 ? "it" : "them");
  }
}
function CartDrawer_Conditional_13_Conditional_43_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 34);
    \u0275\u0275element(1, "i", 74);
    \u0275\u0275text(2, "This hotel checks that you are inside. Allow location when your phone asks.");
    \u0275\u0275elementEnd();
  }
}
function CartDrawer_Conditional_13_Conditional_44_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 33);
    \u0275\u0275element(1, "i", 72);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(ctx_r1.error());
  }
}
function CartDrawer_Conditional_13_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 14)(1, "ul", 15);
    \u0275\u0275repeaterCreate(2, CartDrawer_Conditional_13_For_3_Template, 12, 11, "li", 16, _forTrack02);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "label", 17)(5, "span", 18);
    \u0275\u0275text(6, "Cooking instructions");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "textarea", 19);
    \u0275\u0275listener("input", function CartDrawer_Conditional_13_Template_textarea_input_7_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cart.note.set($event.target.value));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(8, CartDrawer_Conditional_13_Conditional_8_Template, 6, 0, "div", 20);
    \u0275\u0275elementStart(9, "div", 21)(10, "p", 22);
    \u0275\u0275text(11, "Who is ordering?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(12, "p", 23);
    \u0275\u0275text(13, "Each person at the table gets their own orders and bill share, all on one table.");
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(14, CartDrawer_Conditional_13_Conditional_14_Template, 5, 0);
    \u0275\u0275elementStart(15, "label", 17)(16, "span", 18);
    \u0275\u0275text(17, "Your name");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "input", 24);
    \u0275\u0275listener("input", function CartDrawer_Conditional_13_Template_input_input_18_listener($event) {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.me.update({ name: $event.target.value }));
    });
    \u0275\u0275elementEnd()();
    \u0275\u0275conditionalCreate(19, CartDrawer_Conditional_13_Conditional_19_Template, 7, 0);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(20, CartDrawer_Conditional_13_Conditional_20_Template, 3, 2, "p", 25);
    \u0275\u0275conditionalCreate(21, CartDrawer_Conditional_13_Conditional_21_Template, 3, 2, "p", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "div", 27)(23, "dl", 28)(24, "div", 29)(25, "dt", 30);
    \u0275\u0275text(26, "Item total");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(27, "dd", 31);
    \u0275\u0275text(28);
    \u0275\u0275pipe(29, "currency");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "div", 29)(31, "dt", 30);
    \u0275\u0275text(32);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(33, "dd", 31);
    \u0275\u0275text(34);
    \u0275\u0275pipe(35, "currency");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(36, "div", 32)(37, "dt");
    \u0275\u0275text(38, "To pay");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "dd", 31);
    \u0275\u0275text(40);
    \u0275\u0275pipe(41, "currency");
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(42, CartDrawer_Conditional_13_Conditional_42_Template, 6, 2, "p", 33);
    \u0275\u0275conditionalCreate(43, CartDrawer_Conditional_13_Conditional_43_Template, 3, 0, "p", 34);
    \u0275\u0275conditionalCreate(44, CartDrawer_Conditional_13_Conditional_44_Template, 3, 1, "p", 33);
    \u0275\u0275elementStart(45, "button", 35);
    \u0275\u0275listener("click", function CartDrawer_Conditional_13_Template_button_click_45_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.placeOrder());
    });
    \u0275\u0275text(46);
    \u0275\u0275element(47, "i", 36);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(48, "p", 37);
    \u0275\u0275text(49, "You pay after your meal. Nothing is charged now.");
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(2);
    \u0275\u0275repeater(ctx_r1.cart.detailed());
    \u0275\u0275advance(5);
    \u0275\u0275property("value", ctx_r1.cart.note());
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.suggestions().length ? 8 : -1);
    \u0275\u0275advance(6);
    \u0275\u0275conditional(!ctx_r1.cart.table() ? 14 : -1);
    \u0275\u0275advance(4);
    \u0275\u0275property("value", ctx_r1.me.guest().name);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.seats().length ? 19 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.existing() > 0 ? 20 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.others().length ? 21 : -1);
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind4(29, 16, ctx_r1.cart.totals().subtotal, "INR", "symbol-narrow", "1.2-2"));
    \u0275\u0275advance(4);
    \u0275\u0275textInterpolate1("GST (", ctx_r1.menu.hotel().taxRate * 100, "%)");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind4(35, 21, ctx_r1.cart.totals().tax, "INR", "symbol-narrow", "1.2-2"));
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind4(41, 26, ctx_r1.cart.totals().total, "INR", "symbol-narrow", "1.2-2"));
    \u0275\u0275advance(2);
    \u0275\u0275conditional(ctx_r1.cart.unavailable().length ? 42 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.menu.hotel().geoMode !== "off" ? 43 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.error() ? 44 : -1);
    \u0275\u0275advance();
    \u0275\u0275property("disabled", !ctx_r1.cart.table() || ctx_r1.placing() || ctx_r1.cart.unavailable().length > 0 || ctx_r1.cart.orderable().length === 0);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate1(" ", ctx_r1.placing() ? "Sending..." : "Place order", " ");
  }
}
var CartDrawer = class _CartDrawer {
  cart = inject(CartService);
  orders = inject(OrderService);
  me = inject(GuestService);
  menu = inject(MenuService);
  router = inject(Router);
  notify = inject(NotificationService);
  base = this.menu.base;
  image = (d) => this.menu.imageOf(d);
  closeBtn = viewChild("closeBtn", ...ngDevMode ? [{ debugName: "closeBtn" }] : (
    /* istanbul ignore next */
    []
  ));
  seats = computed(() => Array.from({ length: this.menu.seatsOf(this.cart.table()) }, (_, i) => i + 1), ...ngDevMode ? [{ debugName: "seats" }] : (
    /* istanbul ignore next */
    []
  ));
  tableList = computed(() => this.menu.tables(), ...ngDevMode ? [{ debugName: "tableList" }] : (
    /* istanbul ignore next */
    []
  ));
  existing = computed(() => this.orders.myBill().lines.reduce((n, l) => n + l.qty, 0), ...ngDevMode ? [{ debugName: "existing" }] : (
    /* istanbul ignore next */
    []
  ));
  others = computed(() => this.orders.tableGuests().filter((g) => g.id !== this.me.guest().id), ...ngDevMode ? [{ debugName: "others" }] : (
    /* istanbul ignore next */
    []
  ));
  round = computed(() => this.orders.myOrders().length + 1, ...ngDevMode ? [{ debugName: "round" }] : (
    /* istanbul ignore next */
    []
  ));
  /** Breads and sides that go with what is in the cart, shown only when the cart has no bread yet. */
  suggestions = computed(() => {
    const lines = this.cart.detailed();
    if (!lines.length)
      return [];
    const bread = this.menu.categories().find((c) => c.id === "breads");
    if (!bread || lines.some((l) => l.dish.category === "breads"))
      return [];
    return this.menu.dishes().filter((d) => d.category === bread.id && d.available).slice(0, 3);
  }, ...ngDevMode ? [{ debugName: "suggestions" }] : (
    /* istanbul ignore next */
    []
  ));
  constructor() {
    effect(() => {
      const open = this.cart.drawerOpen();
      document.body.style.overflow = open ? "hidden" : "";
      if (open)
        setTimeout(() => this.closeBtn()?.nativeElement.focus(), 60);
    });
  }
  onEscape() {
    this.cart.close();
  }
  firstPortion(d) {
    return d.portions.reduce((a, b) => b.price < a.price ? b : a).id;
  }
  placing = signal(false, ...ngDevMode ? [{ debugName: "placing" }] : (
    /* istanbul ignore next */
    []
  ));
  error = signal("", ...ngDevMode ? [{ debugName: "error" }] : (
    /* istanbul ignore next */
    []
  ));
  async placeOrder() {
    if (!this.cart.table() || this.placing())
      return;
    this.placing.set(true);
    this.error.set("");
    try {
      const order = await this.orders.place();
      this.cart.clear();
      this.cart.close();
      if (order)
        this.notify.success(`${order.id} is with the kitchen for Table ${order.table}.`, "Order placed");
      else
        this.notify.warning("No connection right now. Your order is saved and will be sent automatically.", "Not sent yet");
      this.router.navigate([this.base(), "orders"]);
    } catch (e) {
      this.error.set(e.message);
    } finally {
      this.placing.set(false);
    }
  }
  static \u0275fac = function CartDrawer_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _CartDrawer)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _CartDrawer, selectors: [["app-cart-drawer"]], viewQuery: function CartDrawer_Query(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275viewQuerySignal(ctx.closeBtn, _c02, 5);
    }
    if (rf & 2) {
      \u0275\u0275queryAdvance();
    }
  }, hostBindings: function CartDrawer_HostBindings(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275listener("keydown.escape", function CartDrawer_keydown_escape_HostBindingHandler() {
        return ctx.onEscape();
      }, \u0275\u0275resolveDocument);
    }
  }, decls: 14, vars: 11, consts: [["closeBtn", ""], [1, "fixed", "inset-0", "z-50", "transition-[visibility]", "print:hidden"], ["aria-hidden", "true", 1, "absolute", "inset-0", "bg-forest-950/60", "backdrop-blur-[2px]", "transition-opacity", "duration-300", 3, "click"], ["role", "dialog", "aria-modal", "true", "aria-labelledby", "cart-title", 1, "absolute", "inset-x-0", "bottom-0", "flex", "max-h-[92dvh]", "flex-col", "overflow-hidden", "rounded-t-[28px]", "bg-white", "shadow-2xl", "transition-transform", "duration-300", "ease-out", "md:inset-y-0", "md:left-auto", "md:right-0", "md:max-h-none", "md:w-[470px]", "md:rounded-none", "md:rounded-l-[28px]"], [1, "flex", "items-center", "justify-between", "gap-3", "border-b", "border-line", "px-5", "py-4"], ["id", "cart-title", 1, "font-display", "text-xl", "font-extrabold"], [1, "text-sm", "text-muted"], ["type", "button", "aria-label", "Close your order", 1, "grid", "h-10", "w-10", "place-items-center", "rounded-full", "bg-paper", "hover:bg-line", 3, "click"], [1, "fa-solid", "fa-xmark"], [1, "grid", "flex-1", "place-items-center", "px-6", "py-14", "text-center"], ["src", "images/dishes/masala-chai.svg", "alt", "", 1, "mx-auto", "h-36", "w-36", "opacity-90"], [1, "mt-4", "font-display", "text-lg", "font-bold"], [1, "mx-auto", "mt-1", "max-w-[16rem]", "text-sm", "text-muted"], [1, "mt-5", "inline-flex", "h-11", "items-center", "rounded-full", "bg-forest-900", "px-6", "text-sm", "font-bold", "text-white", "hover:bg-forest-800", 3, "click", "routerLink"], [1, "flex-1", "overflow-y-auto", "px-5", "py-2"], [1, "divide-y", "divide-line"], [1, "flex", "items-center", "gap-3", "py-3.5", 3, "opacity-60"], [1, "mt-3", "block"], [1, "text-sm", "font-semibold"], ["rows", "2", "maxlength", "140", "placeholder", "Less spicy, no onion, extra chutney", 1, "mt-1.5", "w-full", "resize-none", "rounded-2xl", "border", "border-line", "bg-paper", "px-4", "py-3", "text-sm", "outline-none", "transition", "focus:border-forest-700", "focus:bg-white", 3, "input", "value"], [1, "mt-4", "rounded-2xl", "bg-marigold-300/25", "p-3"], [1, "mt-4", "rounded-2xl", "border", "border-line", "p-4"], [1, "text-sm", "font-bold"], [1, "text-xs", "text-muted"], ["type", "text", "autocomplete", "given-name", "maxlength", "24", "placeholder", "e.g. Rohan", 1, "mt-1.5", "h-11", "w-full", "rounded-2xl", "border", "border-line", "bg-paper", "px-4", "text-sm", "outline-none", "transition", "focus:border-forest-700", "focus:bg-white", 3, "input", "value"], [1, "mt-3", "rounded-2xl", "bg-forest-900/5", "px-4", "py-3", "text-sm", "text-forest-800"], [1, "mt-2", "text-xs", "text-muted"], [1, "border-t", "border-line", "bg-white", "px-5", "pb-5", "pt-4"], [1, "space-y-1.5", "text-sm"], [1, "flex", "justify-between"], [1, "text-muted"], [1, "tabular-nums"], [1, "flex", "justify-between", "border-t", "border-dashed", "border-line", "pt-2", "font-display", "text-lg", "font-extrabold"], ["role", "alert", 1, "mt-3", "rounded-2xl", "bg-chili-500/10", "px-4", "py-3", "text-sm", "text-chili-600"], [1, "mt-3", "rounded-2xl", "bg-forest-900/5", "px-4", "py-3", "text-xs", "text-forest-900"], ["type", "button", 1, "mt-4", "disabled:opacity-50", "flex", "h-14", "w-full", "items-center", "justify-center", "gap-2", "rounded-2xl", "bg-marigold-400", "font-display", "text-lg", "font-extrabold", "text-forest-950", "shadow-[0_8px_0_-2px_#c98600]", "transition", "hover:bg-marigold-300", "active:translate-y-1", "active:shadow-none", 3, "click", "disabled"], [1, "fa-solid", "fa-arrow-right", "text-sm"], [1, "mt-2.5", "text-center", "text-xs", "text-muted"], [1, "flex", "items-center", "gap-3", "py-3.5"], ["alt", "", "width", "64", "height", "64", 1, "h-16", "w-16", "shrink-0", "rounded-2xl", "bg-paper", "object-contain", "p-1", 3, "src"], [1, "min-w-0", "flex-1"], [1, "flex", "items-center", "gap-2", "font-semibold", "leading-snug"], [1, "h-2.5", "w-2.5", "shrink-0", "rounded-full"], [1, "truncate"], [1, "shrink-0", "rounded-full", "bg-paper", "px-2", "py-0.5", "text-xs", "font-bold", "text-forest-800"], [1, "text-sm", "font-bold", "text-chili-600"], ["type", "button", 1, "inline-flex", "h-9", "items-center", "gap-1.5", "rounded-full", "border", "border-chili-500", "px-3", "text-sm", "font-bold", "text-chili-600", "hover:bg-chili-500/10"], [1, "text-right"], [1, "fa-solid", "fa-ban", "mr-1", "text-xs"], ["type", "button", 1, "inline-flex", "h-9", "items-center", "gap-1.5", "rounded-full", "border", "border-chili-500", "px-3", "text-sm", "font-bold", "text-chili-600", "hover:bg-chili-500/10", 3, "click"], [1, "fa-solid", "fa-trash", "text-xs"], [1, "inline-flex", "h-9", "items-center", "rounded-full", "bg-marigold-400", "font-bold", "text-forest-950"], ["type", "button", 1, "grid", "h-9", "w-9", "place-items-center", "rounded-full", "hover:bg-marigold-500/40", 3, "click"], [1, "fa-solid", "fa-minus", "text-[10px]"], [1, "min-w-5", "text-center", "text-sm", "tabular-nums"], [1, "fa-solid", "fa-plus", "text-[10px]"], [1, "mt-1", "text-sm", "font-bold", "tabular-nums"], [1, "text-sm", "font-bold", "text-forest-900"], [1, "mt-2", "flex", "flex-wrap", "gap-2"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "bg-white", "px-3", "py-1.5", "text-sm", "font-semibold", "shadow-sm", "ring-1", "ring-line", "transition", "hover:ring-forest-700", "active:scale-95"], ["type", "button", 1, "inline-flex", "items-center", "gap-1.5", "rounded-full", "bg-white", "px-3", "py-1.5", "text-sm", "font-semibold", "shadow-sm", "ring-1", "ring-line", "transition", "hover:ring-forest-700", "active:scale-95", 3, "click"], [1, "mt-3", "text-sm", "font-semibold", "text-chili-600"], [1, "mt-2", "flex", "flex-wrap", "gap-1.5"], ["type", "button", 1, "h-9", "min-w-9", "rounded-full", "border", "border-line", "px-3", "text-sm", "font-bold", "hover:border-forest-700"], ["type", "button", 1, "h-9", "min-w-9", "rounded-full", "border", "border-line", "px-3", "text-sm", "font-bold", "hover:border-forest-700", 3, "click"], [1, "mt-3", "text-sm", "font-semibold"], [1, "font-normal", "text-muted"], ["role", "radiogroup", "aria-label", "Your seat", 1, "mt-1.5", "flex", "flex-wrap", "gap-1.5"], ["type", "button", "role", "radio", 1, "grid", "h-9", "w-9", "place-items-center", "rounded-full", "border", "text-sm", "font-bold", "transition", 3, "class"], ["type", "button", "role", "radio", 1, "grid", "h-9", "w-9", "place-items-center", "rounded-full", "border", "text-sm", "font-bold", "transition", 3, "click"], [1, "fa-solid", "fa-receipt", "mr-1.5"], [1, "fa-solid", "fa-users", "mr-1"], [1, "fa-solid", "fa-circle-exclamation", "mr-1.5"], ["type", "button", 1, "ml-1", "font-bold", "underline", 3, "click"], [1, "fa-solid", "fa-location-dot", "mr-1.5"]], template: function CartDrawer_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 1)(1, "div", 2);
      \u0275\u0275listener("click", function CartDrawer_Template_div_click_1_listener() {
        return ctx.cart.close();
      });
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(2, "aside", 3)(3, "div", 4)(4, "div")(5, "h2", 5);
      \u0275\u0275text(6, "Your order");
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(7, "p", 6);
      \u0275\u0275text(8);
      \u0275\u0275elementEnd()();
      \u0275\u0275elementStart(9, "button", 7, 0);
      \u0275\u0275listener("click", function CartDrawer_Template_button_click_9_listener() {
        return ctx.cart.close();
      });
      \u0275\u0275element(11, "i", 8);
      \u0275\u0275elementEnd()();
      \u0275\u0275conditionalCreate(12, CartDrawer_Conditional_12_Template, 9, 1, "div", 9)(13, CartDrawer_Conditional_13_Template, 50, 31);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275classMap(ctx.cart.drawerOpen() ? "visible" : "invisible delay-300");
      \u0275\u0275advance();
      \u0275\u0275classMap(ctx.cart.drawerOpen() ? "opacity-100" : "opacity-0");
      \u0275\u0275advance();
      \u0275\u0275classMap(ctx.cart.drawerOpen() ? "translate-y-0 md:translate-x-0" : "translate-y-full md:translate-y-0 md:translate-x-full");
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate4("", ctx.cart.table() ? "Table " + ctx.cart.table() : "Choose your table", " \xB7 ", ctx.round() > 1 ? "Order " + ctx.round() + " \xB7 " : "", " ", ctx.cart.count(), " ", ctx.cart.count() === 1 ? "item" : "items");
      \u0275\u0275advance(4);
      \u0275\u0275conditional(ctx.cart.detailed().length === 0 ? 12 : 13);
    }
  }, dependencies: [RouterLink, CurrencyPipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(CartDrawer, [{
    type: Component,
    args: [{ selector: "app-cart-drawer", imports: [CurrencyPipe, RouterLink], template: `<div
  class="fixed inset-0 z-50 transition-[visibility] print:hidden"
  [class]="cart.drawerOpen() ? 'visible' : 'invisible delay-300'"
>
  <div
    class="absolute inset-0 bg-forest-950/60 backdrop-blur-[2px] transition-opacity duration-300"
    [class]="cart.drawerOpen() ? 'opacity-100' : 'opacity-0'"
    (click)="cart.close()"
    aria-hidden="true"
  ></div>

  <aside
    role="dialog"
    aria-modal="true"
    aria-labelledby="cart-title"
    class="absolute inset-x-0 bottom-0 flex max-h-[92dvh] flex-col overflow-hidden rounded-t-[28px] bg-white shadow-2xl transition-transform duration-300 ease-out md:inset-y-0 md:left-auto md:right-0 md:max-h-none md:w-[470px] md:rounded-none md:rounded-l-[28px]"
    [class]="cart.drawerOpen() ? 'translate-y-0 md:translate-x-0' : 'translate-y-full md:translate-y-0 md:translate-x-full'"
  >
    <div class="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
      <div>
        <h2 id="cart-title" class="font-display text-xl font-extrabold">Your order</h2>
        <p class="text-sm text-muted">{{ cart.table() ? 'Table ' + cart.table() : 'Choose your table' }} \xB7 {{ round() > 1 ? 'Order ' + round() + ' \xB7 ' : '' }} {{ cart.count() }} {{ cart.count() === 1 ? 'item' : 'items' }}</p>
      </div>
      <button #closeBtn type="button" (click)="cart.close()" class="grid h-10 w-10 place-items-center rounded-full bg-paper hover:bg-line" aria-label="Close your order">
        <i class="fa-solid fa-xmark"></i>
      </button>
    </div>

    @if (cart.detailed().length === 0) {
      <div class="grid flex-1 place-items-center px-6 py-14 text-center">
        <div>
          <img src="images/dishes/masala-chai.svg" alt="" class="mx-auto h-36 w-36 opacity-90" />
          <h3 class="mt-4 font-display text-lg font-bold">Nothing here yet</h3>
          <p class="mx-auto mt-1 max-w-[16rem] text-sm text-muted">Add a few dishes from the menu and they will show up here.</p>
          <a [routerLink]="base() + '/menu'" (click)="cart.close()" class="mt-5 inline-flex h-11 items-center rounded-full bg-forest-900 px-6 text-sm font-bold text-white hover:bg-forest-800">Browse the menu</a>
        </div>
      </div>
    } @else {
      <div class="flex-1 overflow-y-auto px-5 py-2">
        <ul class="divide-y divide-line">
          @for (l of cart.detailed(); track l.id + l.p) {
            <li class="flex items-center gap-3 py-3.5" [class.opacity-60]="!l.dish.available">
              <img [src]="image(l.dish)" alt="" class="h-16 w-16 shrink-0 rounded-2xl bg-paper object-contain p-1" [class.grayscale]="!l.dish.available" width="64" height="64" />
              <div class="min-w-0 flex-1">
                <p class="flex items-center gap-2 font-semibold leading-snug">
                  <span class="h-2.5 w-2.5 shrink-0 rounded-full" [class]="l.dish.veg ? 'bg-leaf' : 'bg-red-700'"></span>
                  <span class="truncate">{{ l.dish.name }}</span>
                  @if (l.dish.portions.length > 1 || l.portion.label !== 'Regular') { <span class="shrink-0 rounded-full bg-paper px-2 py-0.5 text-xs font-bold text-forest-800">{{ l.portion.label }}</span> }
                </p>
                @if (l.dish.available) {
                  <p class="text-sm text-muted">{{ l.portion.price | currency: 'INR' : 'symbol-narrow' : '1.0-0' }} each</p>
                } @else {
                  <p class="text-sm font-bold text-chili-600"><i class="fa-solid fa-ban mr-1 text-xs"></i>Currently unavailable</p>
                }
              </div>
              @if (!l.dish.available) {
                <button type="button" (click)="cart.remove(l.id, l.p)" class="inline-flex h-9 items-center gap-1.5 rounded-full border border-chili-500 px-3 text-sm font-bold text-chili-600 hover:bg-chili-500/10"><i class="fa-solid fa-trash text-xs"></i> Remove</button>
              } @else {
              <div class="text-right">
                <div class="inline-flex h-9 items-center rounded-full bg-marigold-400 font-bold text-forest-950">
                  <button type="button" (click)="cart.dec(l.id, l.p)" class="grid h-9 w-9 place-items-center rounded-full hover:bg-marigold-500/40" [attr.aria-label]="'Remove one ' + l.dish.name"><i class="fa-solid fa-minus text-[10px]"></i></button>
                  <span class="min-w-5 text-center text-sm tabular-nums">{{ l.qty }}</span>
                  <button type="button" (click)="cart.inc(l.id, l.p)" class="grid h-9 w-9 place-items-center rounded-full hover:bg-marigold-500/40" [attr.aria-label]="'Add one more ' + l.dish.name"><i class="fa-solid fa-plus text-[10px]"></i></button>
                </div>
                <p class="mt-1 text-sm font-bold tabular-nums">{{ l.portion.price * l.qty | currency: 'INR' : 'symbol-narrow' : '1.0-0' }}</p>
              </div>
              }
            </li>
          }
        </ul>

        <label class="mt-3 block">
          <span class="text-sm font-semibold">Cooking instructions</span>
          <textarea
            rows="2"
            maxlength="140"
            [value]="cart.note()"
            (input)="cart.note.set($any($event.target).value)"
            placeholder="Less spicy, no onion, extra chutney"
            class="mt-1.5 w-full resize-none rounded-2xl border border-line bg-paper px-4 py-3 text-sm outline-none transition focus:border-forest-700 focus:bg-white"
          ></textarea>
        </label>

        @if (suggestions().length) {
          <div class="mt-4 rounded-2xl bg-marigold-300/25 p-3">
            <p class="text-sm font-bold text-forest-900">Goes well with your order</p>
            <div class="mt-2 flex flex-wrap gap-2">
              @for (d of suggestions(); track d.id) {
                <button type="button" (click)="cart.add(d.id, firstPortion(d))" class="inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-sm font-semibold shadow-sm ring-1 ring-line transition hover:ring-forest-700 active:scale-95">
                  <i class="fa-solid fa-plus text-[10px]"></i>{{ d.name }}
                </button>
              }
            </div>
          </div>
        }

        <div class="mt-4 rounded-2xl border border-line p-4">
          <p class="text-sm font-bold">Who is ordering?</p>
          <p class="text-xs text-muted">Each person at the table gets their own orders and bill share, all on one table.</p>
          @if (!cart.table()) {
            <p class="mt-3 text-sm font-semibold text-chili-600">Choose your table number</p>
            <div class="mt-2 flex flex-wrap gap-1.5">
              @for (t of tableList(); track t.number) {
                <button type="button" (click)="cart.setTable(t.number)" class="h-9 min-w-9 rounded-full border border-line px-3 text-sm font-bold hover:border-forest-700">{{ t.number }}</button>
              }
            </div>
          }
          <label class="mt-3 block">
            <span class="text-sm font-semibold">Your name</span>
            <input type="text" autocomplete="given-name" maxlength="24" placeholder="e.g. Rohan" [value]="me.guest().name" (input)="me.update({ name: $any($event.target).value })" class="mt-1.5 h-11 w-full rounded-2xl border border-line bg-paper px-4 text-sm outline-none transition focus:border-forest-700 focus:bg-white" />
          </label>
          @if (seats().length) {
            <p class="mt-3 text-sm font-semibold">Your seat <span class="font-normal text-muted">(optional)</span></p>
            <div class="mt-1.5 flex flex-wrap gap-1.5" role="radiogroup" aria-label="Your seat">
              @for (n of seats(); track n) {
                <button type="button" role="radio" [attr.aria-checked]="me.guest().seat === n" (click)="me.update({ seat: me.guest().seat === n ? null : n })" class="grid h-9 w-9 place-items-center rounded-full border text-sm font-bold transition" [class]="me.guest().seat === n ? 'border-forest-900 bg-forest-900 text-white' : 'border-line hover:border-forest-700'">{{ n }}</button>
              }
            </div>
          }
        </div>

        @if (existing() > 0) {
          <p class="mt-3 rounded-2xl bg-forest-900/5 px-4 py-3 text-sm text-forest-800">
            <i class="fa-solid fa-receipt mr-1.5"></i>
            You already have {{ existing() }} {{ existing() === 1 ? 'item' : 'items' }} on the bill. This goes to the kitchen as a new order for you.
          </p>
        }
        @if (others().length) {
          <p class="mt-2 text-xs text-muted"><i class="fa-solid fa-users mr-1"></i>Also at this table: {{ others().length }} other {{ others().length === 1 ? 'guest' : 'guests' }}</p>
        }
      </div>

      <div class="border-t border-line bg-white px-5 pb-5 pt-4">
        <dl class="space-y-1.5 text-sm">
          <div class="flex justify-between"><dt class="text-muted">Item total</dt><dd class="tabular-nums">{{ cart.totals().subtotal | currency: 'INR' : 'symbol-narrow' : '1.2-2' }}</dd></div>
          <div class="flex justify-between"><dt class="text-muted">GST ({{ menu.hotel().taxRate * 100 }}%)</dt><dd class="tabular-nums">{{ cart.totals().tax | currency: 'INR' : 'symbol-narrow' : '1.2-2' }}</dd></div>
          <div class="flex justify-between border-t border-dashed border-line pt-2 font-display text-lg font-extrabold"><dt>To pay</dt><dd class="tabular-nums">{{ cart.totals().total | currency: 'INR' : 'symbol-narrow' : '1.2-2' }}</dd></div>
        </dl>
        @if (cart.unavailable().length) {
          <p class="mt-3 rounded-2xl bg-chili-500/10 px-4 py-3 text-sm text-chili-600" role="alert">
            <i class="fa-solid fa-circle-exclamation mr-1.5"></i>{{ cart.unavailable().length === 1 ? 'One dish is' : 'Some dishes are' }} currently unavailable.
            <button type="button" (click)="cart.removeUnavailable()" class="ml-1 font-bold underline">Remove {{ cart.unavailable().length === 1 ? 'it' : 'them' }}</button> to place your order.
          </p>
        }
        @if (menu.hotel().geoMode !== 'off') {
          <p class="mt-3 rounded-2xl bg-forest-900/5 px-4 py-3 text-xs text-forest-900"><i class="fa-solid fa-location-dot mr-1.5"></i>This hotel checks that you are inside. Allow location when your phone asks.</p>
        }
        @if (error()) {
          <p class="mt-3 rounded-2xl bg-chili-500/10 px-4 py-3 text-sm text-chili-600" role="alert"><i class="fa-solid fa-circle-exclamation mr-1.5"></i>{{ error() }}</p>
        }
        <button type="button" (click)="placeOrder()" [disabled]="!cart.table() || placing() || cart.unavailable().length > 0 || cart.orderable().length === 0" class="mt-4 disabled:opacity-50 flex h-14 w-full items-center justify-center gap-2 rounded-2xl bg-marigold-400 font-display text-lg font-extrabold text-forest-950 shadow-[0_8px_0_-2px_#c98600] transition hover:bg-marigold-300 active:translate-y-1 active:shadow-none">
          {{ placing() ? 'Sending...' : 'Place order' }} <i class="fa-solid fa-arrow-right text-sm"></i>
        </button>
        <p class="mt-2.5 text-center text-xs text-muted">You pay after your meal. Nothing is charged now.</p>
      </div>
    }
  </aside>
</div>
` }]
  }], () => [], { closeBtn: [{ type: ViewChild, args: ["closeBtn", { isSignal: true }] }], onEscape: [{
    type: HostListener,
    args: ["document:keydown.escape"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(CartDrawer, { className: "CartDrawer", filePath: "src/app/features/customer/components/cart-drawer/cart-drawer.ts", lineNumber: 15 });
})();

// src/app/features/shared/layout/main-layout/main-layout.ts
var _c03 = () => ({ exact: true });
function MainLayout_Conditional_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "router-outlet");
  }
}
function MainLayout_Conditional_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 2)(1, "div");
    \u0275\u0275element(2, "img", 18);
    \u0275\u0275elementStart(3, "h1", 19);
    \u0275\u0275text(4, "We could not open this menu");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "p", 20);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "button", 21);
    \u0275\u0275listener("click", function MainLayout_Conditional_4_Template_button_click_7_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.retry());
    });
    \u0275\u0275text(8, "Try again");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.menu.error());
  }
}
function MainLayout_Conditional_5_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 3)(1, "span");
    \u0275\u0275element(2, "i", 22);
    \u0275\u0275text(3, "Loading the menu");
    \u0275\u0275elementEnd()();
  }
}
function MainLayout_Conditional_6_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-footer");
  }
}
function MainLayout_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 23);
    \u0275\u0275listener("click", function MainLayout_Conditional_7_Template_button_click_0_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.cart.open());
    });
    \u0275\u0275elementStart(1, "span", 24)(2, "span", 25);
    \u0275\u0275element(3, "i", 26);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(4, "span")(5, "span", 27);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "span", 28);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(9, "span", 29);
    \u0275\u0275text(10);
    \u0275\u0275pipe(11, "currency");
    \u0275\u0275elementStart(12, "span", 30);
    \u0275\u0275text(13, "View ");
    \u0275\u0275element(14, "i", 31);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate2("", ctx_r1.cart.count(), " ", ctx_r1.cart.count() === 1 ? "item" : "items", " added");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("Table ", ctx_r1.cart.table());
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", \u0275\u0275pipeBind4(11, 4, ctx_r1.cart.subtotal(), "INR", "symbol-narrow", "1.0-0"), " ");
  }
}
function MainLayout_Conditional_26_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "span", 15);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.activeCount());
  }
}
function MainLayout_Conditional_33_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "span", 17);
  }
}
var MainLayout = class _MainLayout {
  cart = inject(CartService);
  router = inject(Router);
  route = inject(ActivatedRoute);
  destroyRef = inject(DestroyRef);
  menu = inject(MenuService);
  orders = inject(OrderService);
  slug = signal("", ...ngDevMode ? [{ debugName: "slug" }] : (
    /* istanbul ignore next */
    []
  ));
  vp = inject(ViewportService);
  notify = inject(NotificationService);
  sound = inject(SoundService);
  pwa = inject(PwaService);
  /** Bottom tab ke badge: abhi chal rahe (served nahi) orders + phone me atke hue orders */
  activeCount = computed(() => this.orders.myOrders().filter((o) => o.status !== "served").length + this.orders.outbox().length, ...ngDevMode ? [{ debugName: "activeCount" }] : (
    /* istanbul ignore next */
    []
  ));
  billDue = computed(() => this.orders.myBill().lines.length > 0, ...ngDevMode ? [{ debugName: "billDue" }] : (
    /* istanbul ignore next */
    []
  ));
  unlockAudio() {
    this.sound.unlock();
  }
  primed = false;
  known = /* @__PURE__ */ new Map();
  knownVoid = /* @__PURE__ */ new Set();
  url = signal(this.router.url, ...ngDevMode ? [{ debugName: "url" }] : (
    /* istanbul ignore next */
    []
  ));
  isHome = computed(() => /^\/h\/[^/?#]+\/?(\?.*)?(#.*)?$/.test(this.url()), ...ngDevMode ? [{ debugName: "isHome" }] : (
    /* istanbul ignore next */
    []
  ));
  showBar = computed(() => this.cart.count() > 0 && !this.cart.drawerOpen() && !/\/bill/.test(this.url()), ...ngDevMode ? [{ debugName: "showBar" }] : (
    /* istanbul ignore next */
    []
  ));
  retry() {
    void this.menu.load(this.slug());
  }
  constructor() {
    this.route.paramMap.pipe(takeUntilDestroyed()).subscribe((p) => {
      this.slug.set(p.get("slug") ?? "");
      void this.menu.load(this.slug());
    });
    this.orders.startCustomer();
    effect(() => {
      const synced = this.orders.synced();
      const mine = this.orders.myOrders();
      const voided = this.orders.myVoided();
      untracked(() => {
        if (!synced)
          return;
        const tell = (msg, title, warn = false) => {
          if (!this.primed)
            return;
          warn ? this.notify.warning(msg, title) : this.notify.info(msg, title);
          this.sound.chime("alert");
          try {
            navigator.vibrate?.([120, 60, 120]);
          } catch {
          }
        };
        for (const o of mine) {
          const prev = this.known.get(o.pk);
          if (prev && prev.status !== o.status) {
            tell(o.status === "preparing" ? "The kitchen has started cooking." : "Enjoy your meal!", o.status === "preparing" ? `${o.id} is being prepared` : `${o.id} is served`);
          } else if (prev && !prev.seen && o.seen) {
            tell("The hotel has received your order.", `${o.id} received`);
          }
          this.known.set(o.pk, { status: o.status, seen: !!o.seen });
        }
        for (const o of voided) {
          if (!this.knownVoid.has(o.pk)) {
            this.knownVoid.add(o.pk);
            tell(o.voidReason || "Cancelled by the hotel.", `${o.id} was cancelled`, true);
          }
        }
        this.primed = true;
      });
    });
    effect(() => {
      const h = this.menu.hotel();
      const t = this.cart.table();
      if (!h.slug || !this.menu.loaded())
        return;
      const q = t ? `?t=${t}&k=${encodeURIComponent(this.cart.token())}` : "";
      this.pwa.setManifest({ name: `${h.name} - Order`, shortName: h.name, startPath: `/h/${h.slug}${q}` });
    });
    this.destroyRef.onDestroy(() => this.orders.stop());
    this.route.queryParamMap.pipe(takeUntilDestroyed()).subscribe((p) => {
      const t = Number(p.get("t") ?? p.get("table"));
      if (t)
        this.cart.setTable(t, p.get("k") ?? "");
    });
    this.router.events.pipe(filter((e) => e instanceof NavigationEnd), takeUntilDestroyed(this.destroyRef)).subscribe((e) => this.url.set(e.urlAfterRedirects));
  }
  static \u0275fac = function MainLayout_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _MainLayout)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _MainLayout, selectors: [["app-main-layout"]], hostBindings: function MainLayout_HostBindings(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275listener("pointerdown", function MainLayout_pointerdown_HostBindingHandler() {
        return ctx.unlockAudio();
      }, \u0275\u0275resolveDocument);
    }
  }, decls: 37, vars: 13, consts: [[1, "flex", "min-h-dvh", "flex-col"], [1, "flex-1", "pt-[calc(3.5rem+env(safe-area-inset-top))]", "pb-[calc(4.75rem+env(safe-area-inset-bottom))]", "md:pb-0"], [1, "mx-auto", "grid", "min-h-[60vh]", "max-w-lg", "place-items-center", "px-6", "text-center"], ["role", "status", 1, "grid", "min-h-[60vh]", "place-items-center", "text-muted"], ["type", "button", 1, "pop", "fixed", "inset-x-3", "bottom-[calc(4.9rem+env(safe-area-inset-bottom))]", "z-30", "flex", "items-center", "justify-between", "gap-3", "rounded-2xl", "bg-forest-900", "px-4", "py-3", "text-left", "text-white", "shadow-[0_14px_36px_rgba(7,38,34,.45)]", "ring-1", "ring-white/10", "transition", "hover:bg-forest-800", "md:inset-x-auto", "md:bottom-8", "md:right-8", "md:w-[380px]", "md:px-5", "md:py-3.5", "print:hidden"], ["aria-label", "App", 1, "fixed", "inset-x-0", "bottom-0", "z-40", "border-t", "border-line", "bg-white/95", "pb-[env(safe-area-inset-bottom)]", "backdrop-blur", "md:hidden", "print:hidden"], [1, "mx-auto", "grid", "max-w-md", "grid-cols-4"], ["routerLinkActive", "active-tab", 1, "tab", 3, "routerLink", "routerLinkActiveOptions"], [1, "pill"], [1, "fa-solid", "fa-house"], [1, "lbl"], ["routerLinkActive", "active-tab", 1, "tab", 3, "routerLink"], [1, "fa-solid", "fa-utensils"], [1, "pill", "relative"], [1, "fa-solid", "fa-bell-concierge"], [1, "absolute", "-right-2", "-top-1", "grid", "h-4", "min-w-4", "place-items-center", "rounded-full", "bg-chili-500", "px-1", "text-[10px]", "font-bold", "text-white"], [1, "fa-solid", "fa-receipt"], [1, "absolute", "-right-1", "top-0", "h-2.5", "w-2.5", "rounded-full", "bg-marigold-500", "ring-2", "ring-white"], ["src", "images/dishes/_plate.svg", "alt", "", 1, "mx-auto", "h-32", "w-32", "opacity-80"], [1, "mt-4", "text-2xl", "font-extrabold"], [1, "mt-2", "text-muted"], ["type", "button", 1, "mt-6", "inline-flex", "h-12", "items-center", "gap-2", "rounded-full", "bg-forest-900", "px-7", "font-bold", "text-white", "hover:bg-forest-800", 3, "click"], [1, "fa-solid", "fa-circle-notch", "fa-spin", "mr-2"], ["type", "button", 1, "pop", "fixed", "inset-x-3", "bottom-[calc(4.9rem+env(safe-area-inset-bottom))]", "z-30", "flex", "items-center", "justify-between", "gap-3", "rounded-2xl", "bg-forest-900", "px-4", "py-3", "text-left", "text-white", "shadow-[0_14px_36px_rgba(7,38,34,.45)]", "ring-1", "ring-white/10", "transition", "hover:bg-forest-800", "md:inset-x-auto", "md:bottom-8", "md:right-8", "md:w-[380px]", "md:px-5", "md:py-3.5", "print:hidden", 3, "click"], [1, "flex", "items-center", "gap-3"], [1, "grid", "h-9", "w-9", "place-items-center", "rounded-full", "bg-marigold-400", "text-forest-950"], [1, "fa-solid", "fa-bag-shopping"], [1, "block", "text-sm", "font-bold", "leading-tight"], [1, "block", "text-xs", "text-white/65"], [1, "flex", "items-center", "gap-2", "font-display", "text-base", "font-bold"], [1, "text-sm", "font-semibold", "text-marigold-400"], [1, "fa-solid", "fa-arrow-right", "ml-1", "text-xs"]], template: function MainLayout_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0);
      \u0275\u0275element(1, "app-header");
      \u0275\u0275elementStart(2, "main", 1);
      \u0275\u0275conditionalCreate(3, MainLayout_Conditional_3_Template, 1, 0, "router-outlet")(4, MainLayout_Conditional_4_Template, 9, 1, "div", 2)(5, MainLayout_Conditional_5_Template, 4, 0, "div", 3);
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(6, MainLayout_Conditional_6_Template, 1, 0, "app-footer");
      \u0275\u0275elementEnd();
      \u0275\u0275conditionalCreate(7, MainLayout_Conditional_7_Template, 15, 9, "button", 4);
      \u0275\u0275elementStart(8, "nav", 5)(9, "ul", 6)(10, "li")(11, "a", 7)(12, "span", 8);
      \u0275\u0275element(13, "i", 9);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(14, "span", 10);
      \u0275\u0275text(15, "Home");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(16, "li")(17, "a", 11)(18, "span", 8);
      \u0275\u0275element(19, "i", 12);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(20, "span", 10);
      \u0275\u0275text(21, "Menu");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(22, "li")(23, "a", 11)(24, "span", 13);
      \u0275\u0275element(25, "i", 14);
      \u0275\u0275conditionalCreate(26, MainLayout_Conditional_26_Template, 2, 1, "span", 15);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(27, "span", 10);
      \u0275\u0275text(28, "Orders");
      \u0275\u0275elementEnd()()();
      \u0275\u0275elementStart(29, "li")(30, "a", 11)(31, "span", 13);
      \u0275\u0275element(32, "i", 16);
      \u0275\u0275conditionalCreate(33, MainLayout_Conditional_33_Template, 1, 0, "span", 17);
      \u0275\u0275elementEnd();
      \u0275\u0275elementStart(34, "span", 10);
      \u0275\u0275text(35, "Bill");
      \u0275\u0275elementEnd()()()()();
      \u0275\u0275element(36, "app-cart-drawer");
    }
    if (rf & 2) {
      \u0275\u0275advance(2);
      \u0275\u0275classMap(ctx.isHome() ? "md:pt-0" : "md:pt-16");
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.menu.loaded() && ctx.menu.slug() === ctx.slug() ? 3 : ctx.menu.error() ? 4 : 5);
      \u0275\u0275advance(3);
      \u0275\u0275conditional(!ctx.vp.phone() ? 6 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.showBar() ? 7 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275property("routerLink", ctx.menu.base())("routerLinkActiveOptions", \u0275\u0275pureFunction0(12, _c03));
      \u0275\u0275advance(6);
      \u0275\u0275property("routerLink", ctx.menu.base() + "/menu");
      \u0275\u0275advance(6);
      \u0275\u0275property("routerLink", ctx.menu.base() + "/orders");
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.activeCount() > 0 ? 26 : -1);
      \u0275\u0275advance(4);
      \u0275\u0275property("routerLink", ctx.menu.base() + "/bill");
      \u0275\u0275advance(3);
      \u0275\u0275conditional(ctx.billDue() ? 33 : -1);
    }
  }, dependencies: [RouterOutlet, RouterLink, RouterLinkActive, Header, Footer, CartDrawer, CurrencyPipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(MainLayout, [{
    type: Component,
    args: [{ selector: "app-main-layout", imports: [RouterOutlet, RouterLink, RouterLinkActive, Header, Footer, CartDrawer, CurrencyPipe], template: `<div class="flex min-h-dvh flex-col">
  <app-header />
  <main
    class="flex-1 pt-[calc(3.5rem+env(safe-area-inset-top))] pb-[calc(4.75rem+env(safe-area-inset-bottom))] md:pb-0"
    [class]="isHome() ? 'md:pt-0' : 'md:pt-16'"
  >
    @if (menu.loaded() && menu.slug() === slug()) {
      <router-outlet />
    } @else if (menu.error()) {
      <div class="mx-auto grid min-h-[60vh] max-w-lg place-items-center px-6 text-center">
        <div>
          <img src="images/dishes/_plate.svg" alt="" class="mx-auto h-32 w-32 opacity-80" />
          <h1 class="mt-4 text-2xl font-extrabold">We could not open this menu</h1>
          <p class="mt-2 text-muted">{{ menu.error() }}</p>
          <button type="button" (click)="retry()" class="mt-6 inline-flex h-12 items-center gap-2 rounded-full bg-forest-900 px-7 font-bold text-white hover:bg-forest-800">Try again</button>
        </div>
      </div>
    } @else {
      <div class="grid min-h-[60vh] place-items-center text-muted" role="status"><span><i class="fa-solid fa-circle-notch fa-spin mr-2"></i>Loading the menu</span></div>
    }
  </main>
  @if (!vp.phone()) { <app-footer /> }
</div>

@if (showBar()) {
  <button
    type="button"
    (click)="cart.open()"
    class="pop fixed inset-x-3 bottom-[calc(4.9rem+env(safe-area-inset-bottom))] z-30 flex items-center justify-between gap-3 rounded-2xl bg-forest-900 px-4 py-3 text-left text-white shadow-[0_14px_36px_rgba(7,38,34,.45)] ring-1 ring-white/10 transition hover:bg-forest-800 md:inset-x-auto md:bottom-8 md:right-8 md:w-[380px] md:px-5 md:py-3.5 print:hidden"
  >
    <span class="flex items-center gap-3">
      <span class="grid h-9 w-9 place-items-center rounded-full bg-marigold-400 text-forest-950"><i class="fa-solid fa-bag-shopping"></i></span>
      <span>
        <span class="block text-sm font-bold leading-tight">{{ cart.count() }} {{ cart.count() === 1 ? 'item' : 'items' }} added</span>
        <span class="block text-xs text-white/65">Table {{ cart.table() }}</span>
      </span>
    </span>
    <span class="flex items-center gap-2 font-display text-base font-bold">
      {{ cart.subtotal() | currency: 'INR' : 'symbol-narrow' : '1.0-0' }}
      <span class="text-sm font-semibold text-marigold-400">View <i class="fa-solid fa-arrow-right ml-1 text-xs"></i></span>
    </span>
  </button>
}

<!-- Phone: app jaisa bottom tab bar -->
<nav class="fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 pb-[env(safe-area-inset-bottom)] backdrop-blur md:hidden print:hidden" aria-label="App">
  <ul class="mx-auto grid max-w-md grid-cols-4">
    <li>
      <a [routerLink]="menu.base()" routerLinkActive="active-tab" [routerLinkActiveOptions]="{ exact: true }" class="tab">
        <span class="pill"><i class="fa-solid fa-house"></i></span><span class="lbl">Home</span>
      </a>
    </li>
    <li>
      <a [routerLink]="menu.base() + '/menu'" routerLinkActive="active-tab" class="tab">
        <span class="pill"><i class="fa-solid fa-utensils"></i></span><span class="lbl">Menu</span>
      </a>
    </li>
    <li>
      <a [routerLink]="menu.base() + '/orders'" routerLinkActive="active-tab" class="tab">
        <span class="pill relative"><i class="fa-solid fa-bell-concierge"></i>
          @if (activeCount() > 0) { <span class="absolute -right-2 -top-1 grid h-4 min-w-4 place-items-center rounded-full bg-chili-500 px-1 text-[10px] font-bold text-white">{{ activeCount() }}</span> }
        </span><span class="lbl">Orders</span>
      </a>
    </li>
    <li>
      <a [routerLink]="menu.base() + '/bill'" routerLinkActive="active-tab" class="tab">
        <span class="pill relative"><i class="fa-solid fa-receipt"></i>
          @if (billDue()) { <span class="absolute -right-1 top-0 h-2.5 w-2.5 rounded-full bg-marigold-500 ring-2 ring-white"></span> }
        </span><span class="lbl">Bill</span>
      </a>
    </li>
  </ul>
</nav>

<app-cart-drawer />
` }]
  }], () => [], { unlockAudio: [{
    type: HostListener,
    args: ["document:pointerdown"]
  }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(MainLayout, { className: "MainLayout", filePath: "src/app/features/shared/layout/main-layout/main-layout.ts", lineNumber: 22 });
})();

// src/app/features/customer/components/dish-marquee/dish-marquee.ts
var _c04 = (a0) => ({ q: a0 });
var _forTrack03 = ($index, $item) => $item.id;
function DishMarquee_For_3_For_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 2);
    \u0275\u0275element(1, "img", 3);
    \u0275\u0275elementStart(2, "span", 4);
    \u0275\u0275text(3);
    \u0275\u0275elementStart(4, "span", 5);
    \u0275\u0275text(5);
    \u0275\u0275pipe(6, "currency");
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const d_r1 = ctx.$implicit;
    const copy_r2 = \u0275\u0275nextContext().$implicit;
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275property("routerLink", ctx_r2.base() + "/menu")("queryParams", \u0275\u0275pureFunction1(12, _c04, d_r1.name));
    \u0275\u0275attribute("aria-hidden", copy_r2 === 1 ? "true" : null)("tabindex", copy_r2 === 1 ? -1 : null);
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r2.image(d_r1), \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", d_r1.name, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275\u0275pipeBind4(6, 7, ctx_r2.from(d_r1), "INR", "symbol-narrow", "1.0-0"));
  }
}
function DishMarquee_For_3_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275repeaterCreate(0, DishMarquee_For_3_For_1_Template, 7, 14, "a", 2, _forTrack03);
  }
  if (rf & 2) {
    const ctx_r2 = \u0275\u0275nextContext();
    \u0275\u0275repeater(ctx_r2.dishes());
  }
}
var DishMarquee = class _DishMarquee {
  menu = inject(MenuService);
  base = this.menu.base;
  image = (d) => this.menu.imageOf(d);
  from = (d) => this.menu.priceFrom(d);
  dishes = computed(() => this.menu.dishes().filter((d) => d.available).slice(0, 18), ...ngDevMode ? [{ debugName: "dishes" }] : (
    /* istanbul ignore next */
    []
  ));
  loop = [0, 1];
  static \u0275fac = function DishMarquee_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _DishMarquee)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _DishMarquee, selectors: [["app-dish-marquee"]], decls: 4, vars: 0, consts: [["aria-label", "Popular dishes", 1, "marquee", "relative", "overflow-hidden", "border-t", "border-white/10", "bg-forest-950/40", "py-4", "backdrop-blur-sm"], [1, "marquee-track", "flex", "w-max", "gap-3", "pl-3"], [1, "flex", "items-center", "gap-3", "rounded-full", "border", "border-white/15", "bg-white/10", "py-1.5", "pl-1.5", "pr-5", "text-white", "transition", "hover:bg-white/20", 3, "routerLink", "queryParams"], ["alt", "", "width", "52", "height", "52", "loading", "lazy", 1, "h-[52px]", "w-[52px]", "rounded-full", "bg-white/90", "object-contain", "p-0.5", 3, "src"], [1, "whitespace-nowrap", "text-sm", "font-semibold", "leading-tight"], [1, "block", "text-xs", "font-normal", "text-marigold-300"]], template: function DishMarquee_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275elementStart(0, "div", 0)(1, "div", 1);
      \u0275\u0275repeaterCreate(2, DishMarquee_For_3_Template, 2, 0, null, null, \u0275\u0275repeaterTrackByIdentity);
      \u0275\u0275elementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(2);
      \u0275\u0275repeater(ctx.loop);
    }
  }, dependencies: [RouterLink, CurrencyPipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(DishMarquee, [{
    type: Component,
    args: [{ selector: "app-dish-marquee", imports: [RouterLink, CurrencyPipe], template: `<div class="marquee relative overflow-hidden border-t border-white/10 bg-forest-950/40 py-4 backdrop-blur-sm" aria-label="Popular dishes">
  <div class="marquee-track flex w-max gap-3 pl-3">
    @for (copy of loop; track copy) {
      @for (d of dishes(); track d.id) {
        <a
          [routerLink]="base() + '/menu'"
          [queryParams]="{ q: d.name }"
          class="flex items-center gap-3 rounded-full border border-white/15 bg-white/10 py-1.5 pl-1.5 pr-5 text-white transition hover:bg-white/20"
          [attr.aria-hidden]="copy === 1 ? 'true' : null"
          [attr.tabindex]="copy === 1 ? -1 : null"
        >
          <img [src]="image(d)" alt="" width="52" height="52" class="h-[52px] w-[52px] rounded-full bg-white/90 object-contain p-0.5" loading="lazy" />
          <span class="whitespace-nowrap text-sm font-semibold leading-tight">
            {{ d.name }}
            <span class="block text-xs font-normal text-marigold-300">{{ from(d) | currency: 'INR' : 'symbol-narrow' : '1.0-0' }}</span>
          </span>
        </a>
      }
    }
  </div>
</div>
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(DishMarquee, { className: "DishMarquee", filePath: "src/app/features/customer/components/dish-marquee/dish-marquee.ts", lineNumber: 11 });
})();

// src/app/features/customer/components/hero-slider/hero-slider.ts
var _c05 = (a0) => ({ q: a0 });
var _forTrack04 = ($index, $item) => $item.id;
function HeroSlider_Conditional_0_For_2_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "div", 33);
  }
  if (rf & 2) {
    const s_r3 = ctx.$implicit;
    const \u0275$index_4_r4 = ctx.$index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classMap(\u0275$index_4_r4 === ctx_r1.active() ? "opacity-100" : "opacity-0");
    \u0275\u0275styleProp("background", ctx_r1.bg(s_r3));
  }
}
function HeroSlider_Conditional_0_For_40_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r7 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "span", 36);
    \u0275\u0275listener("animationend", function HeroSlider_Conditional_0_For_40_Conditional_1_Template_span_animationend_0_listener() {
      \u0275\u0275restoreView(_r7);
      const ctx_r1 = \u0275\u0275nextContext(3);
      return \u0275\u0275resetView(ctx_r1.next());
    });
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(3);
    \u0275\u0275styleProp("animation-play-state", ctx_r1.paused() ? "paused" : "running");
  }
}
function HeroSlider_Conditional_0_For_40_Template(rf, ctx) {
  if (rf & 1) {
    const _r5 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "button", 34);
    \u0275\u0275listener("click", function HeroSlider_Conditional_0_For_40_Template_button_click_0_listener() {
      const \u0275$index_67_r6 = \u0275\u0275restoreView(_r5).$index;
      const ctx_r1 = \u0275\u0275nextContext(2);
      return \u0275\u0275resetView(ctx_r1.go(\u0275$index_67_r6));
    });
    \u0275\u0275conditionalCreate(1, HeroSlider_Conditional_0_For_40_Conditional_1_Template, 1, 2, "span", 35);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r8 = ctx.$implicit;
    const \u0275$index_67_r6 = ctx.$index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classMap(\u0275$index_67_r6 === ctx_r1.active() ? "w-14" : "w-6 hover:bg-white/40");
    \u0275\u0275attribute("aria-selected", \u0275$index_67_r6 === ctx_r1.active())("aria-label", s_r8.dish.name);
    \u0275\u0275advance();
    \u0275\u0275conditional(\u0275$index_67_r6 === ctx_r1.active() ? 1 : -1);
  }
}
function HeroSlider_Conditional_0_For_47_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 37);
    \u0275\u0275element(1, "img", 38);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const s_r9 = ctx.$implicit;
    const \u0275$index_83_r10 = ctx.$index;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275classMap(\u0275$index_83_r10 === ctx_r1.active() ? "scale-100 rotate-0 opacity-100" : "scale-75 -rotate-[28deg] opacity-0");
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r1.image(s_r9.dish), \u0275\u0275sanitizeUrl);
    \u0275\u0275attribute("fetchpriority", \u0275$index_83_r10 === 0 ? "high" : null);
  }
}
function HeroSlider_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "section", 1);
    \u0275\u0275listener("mouseenter", function HeroSlider_Conditional_0_Template_section_mouseenter_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.paused.set(true));
    })("mouseleave", function HeroSlider_Conditional_0_Template_section_mouseleave_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.paused.set(false));
    })("focusin", function HeroSlider_Conditional_0_Template_section_focusin_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.paused.set(true));
    })("focusout", function HeroSlider_Conditional_0_Template_section_focusout_0_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.paused.set(false));
    })("touchstart", function HeroSlider_Conditional_0_Template_section_touchstart_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.touchStart($event));
    })("touchend", function HeroSlider_Conditional_0_Template_section_touchend_0_listener($event) {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.touchEnd($event));
    });
    \u0275\u0275repeaterCreate(1, HeroSlider_Conditional_0_For_2_Template, 1, 4, "div", 2, _forTrack04);
    \u0275\u0275elementStart(3, "div", 3)(4, "div", 4)(5, "p", 5);
    \u0275\u0275element(6, "i", 6);
    \u0275\u0275text(7);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(8, "h1", 7);
    \u0275\u0275text(9, " Order from your table.");
    \u0275\u0275element(10, "br");
    \u0275\u0275elementStart(11, "span", 8);
    \u0275\u0275text(12, "We bring it over.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(13, "p", 9);
    \u0275\u0275text(14, " Pick your dishes from the menu, send the order to the counter and track it until it reaches you. Pay when you are done. ");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "div", 10)(16, "a", 11);
    \u0275\u0275text(17, " View the menu ");
    \u0275\u0275element(18, "i", 12);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(19, "a", 13);
    \u0275\u0275text(20, "How it works");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(21, "div", 14)(22, "div", 15)(23, "p", 16);
    \u0275\u0275text(24, "Now showing");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(25, "p", 17);
    \u0275\u0275text(26);
    \u0275\u0275elementStart(27, "span", 18);
    \u0275\u0275text(28);
    \u0275\u0275pipe(29, "currency");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(30, "p", 19);
    \u0275\u0275text(31);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "a", 20);
    \u0275\u0275element(33, "i", 21);
    \u0275\u0275text(34, " Order ");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(35, "div", 22)(36, "button", 23);
    \u0275\u0275listener("click", function HeroSlider_Conditional_0_Template_button_click_36_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.prev());
    });
    \u0275\u0275element(37, "i", 24);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(38, "div", 25);
    \u0275\u0275repeaterCreate(39, HeroSlider_Conditional_0_For_40_Template, 2, 5, "button", 26, _forTrack04);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(41, "button", 27);
    \u0275\u0275listener("click", function HeroSlider_Conditional_0_Template_button_click_41_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.next());
    });
    \u0275\u0275element(42, "i", 28);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(43, "div", 29);
    \u0275\u0275element(44, "div", 30)(45, "div", 31);
    \u0275\u0275repeaterCreate(46, HeroSlider_Conditional_0_For_47_Template, 2, 4, "div", 32, _forTrack04);
    \u0275\u0275elementEnd()();
    \u0275\u0275element(48, "app-dish-marquee");
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance();
    \u0275\u0275repeater(ctx_r1.slides());
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate1(" ", ctx_r1.cart.table() ? "You are seated at Table " + ctx_r1.cart.table() : "Welcome to " + ctx_r1.hotel().name, " ");
    \u0275\u0275advance(9);
    \u0275\u0275property("routerLink", ctx_r1.base() + "/menu");
    \u0275\u0275advance(3);
    \u0275\u0275property("routerLink", ctx_r1.base());
    \u0275\u0275advance(7);
    \u0275\u0275textInterpolate1(" ", ctx_r1.dish().name, " ");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate2("", ctx_r1.dish().portions.length > 1 ? "from " : "", "", \u0275\u0275pipeBind4(29, 10, ctx_r1.from(ctx_r1.dish()), "INR", "symbol-narrow", "1.0-0"));
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate(ctx_r1.current().line);
    \u0275\u0275advance();
    \u0275\u0275property("routerLink", ctx_r1.base() + "/menu")("queryParams", \u0275\u0275pureFunction1(15, _c05, ctx_r1.dish().name));
    \u0275\u0275attribute("aria-label", "Order " + ctx_r1.dish().name);
    \u0275\u0275advance(7);
    \u0275\u0275repeater(ctx_r1.slides());
    \u0275\u0275advance(7);
    \u0275\u0275repeater(ctx_r1.slides());
  }
}
var PALETTES = [
  { from: "#072622", to: "#145246", glow: "#f5a300" },
  { from: "#1f0a2e", to: "#5b1c55", glow: "#ffbf3c" },
  { from: "#2d0f0b", to: "#85301a", glow: "#ff8a3c" },
  { from: "#08243a", to: "#176a85", glow: "#7be0c3" },
  { from: "#2b1c05", to: "#7a4f0c", glow: "#ffd24a" }
];
var HeroSlider = class _HeroSlider {
  cart = inject(CartService);
  menu = inject(MenuService);
  base = this.menu.base;
  hotel = this.menu.hotel;
  image = (d) => this.menu.imageOf(d);
  from = (d) => this.menu.priceFrom(d);
  /** Up to five available dishes, best sellers first, so the hero always shows what the kitchen is serving. */
  slides = computed(() => {
    const ok = this.menu.dishes().filter((d) => d.available);
    const ranked = [...ok.filter((d) => d.bestseller), ...ok.filter((d) => !d.bestseller)].slice(0, 5);
    return ranked.map((dish, i) => __spreadValues({ dish, id: dish.id, line: dish.desc }, PALETTES[i % PALETTES.length]));
  }, ...ngDevMode ? [{ debugName: "slides" }] : (
    /* istanbul ignore next */
    []
  ));
  active = signal(0, ...ngDevMode ? [{ debugName: "active" }] : (
    /* istanbul ignore next */
    []
  ));
  paused = signal(false, ...ngDevMode ? [{ debugName: "paused" }] : (
    /* istanbul ignore next */
    []
  ));
  current = computed(() => this.slides()[this.active() % Math.max(1, this.slides().length)], ...ngDevMode ? [{ debugName: "current" }] : (
    /* istanbul ignore next */
    []
  ));
  dish = computed(() => this.current()?.dish, ...ngDevMode ? [{ debugName: "dish" }] : (
    /* istanbul ignore next */
    []
  ));
  touchX = 0;
  go(i) {
    const n = this.slides().length || 1;
    this.active.set((i + n) % n);
  }
  next() {
    this.go(this.active() + 1);
  }
  prev() {
    this.go(this.active() - 1);
  }
  touchStart(e) {
    this.touchX = e.changedTouches[0].clientX;
  }
  touchEnd(e) {
    const dx = e.changedTouches[0].clientX - this.touchX;
    if (Math.abs(dx) > 45)
      dx < 0 ? this.next() : this.prev();
  }
  bg(s) {
    return `radial-gradient(60% 70% at 72% 48%, ${s.glow}33 0%, transparent 70%), linear-gradient(135deg, ${s.from} 0%, ${s.to} 100%)`;
  }
  static \u0275fac = function HeroSlider_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _HeroSlider)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _HeroSlider, selectors: [["app-hero-slider"]], decls: 1, vars: 1, consts: [["aria-roledescription", "carousel", "aria-label", "Featured dishes", 1, "relative", "isolate", "flex", "min-h-[100svh]", "flex-col", "overflow-hidden", "text-white"], ["aria-roledescription", "carousel", "aria-label", "Featured dishes", 1, "relative", "isolate", "flex", "min-h-[100svh]", "flex-col", "overflow-hidden", "text-white", 3, "mouseenter", "mouseleave", "focusin", "focusout", "touchstart", "touchend"], ["aria-hidden", "true", 1, "absolute", "inset-0", "-z-10", "transition-opacity", "duration-[1200ms]", "motion-reduce:transition-none", 3, "class", "background"], [1, "mx-auto", "grid", "w-full", "max-w-7xl", "flex-1", "items-center", "gap-2", "px-5", "pb-6", "pt-24", "sm:px-8", "lg:grid-cols-[1.05fr_1fr]", "lg:gap-10", "lg:pt-20"], [1, "relative", "z-10", "order-2", "text-center", "lg:order-1", "lg:text-left"], [1, "inline-flex", "items-center", "gap-2", "rounded-full", "bg-white/10", "px-4", "py-2", "text-sm", "font-medium", "ring-1", "ring-white/15"], [1, "fa-solid", "fa-chair", "text-marigold-400"], [1, "mt-5", "text-[clamp(2.3rem,5.2vw,4.6rem)]", "font-extrabold", "leading-[0.98]", "tracking-[-0.03em]"], [1, "text-marigold-400"], [1, "mx-auto", "mt-5", "max-w-lg", "text-base", "leading-relaxed", "text-white/75", "sm:text-lg", "lg:mx-0"], [1, "mt-7", "flex", "flex-wrap", "items-center", "justify-center", "gap-3", "lg:justify-start"], [1, "inline-flex", "h-12", "items-center", "gap-2", "rounded-2xl", "bg-marigold-400", "px-6", "font-display", "text-base", "sm:h-14", "sm:px-7", "sm:text-lg", "font-extrabold", "text-forest-950", "shadow-[0_8px_0_-2px_#c98600]", "transition", "hover:bg-marigold-300", "active:translate-y-1", "active:shadow-none", 3, "routerLink"], [1, "fa-solid", "fa-arrow-right", "text-sm"], ["fragment", "how", 1, "inline-flex", "h-12", "items-center", "rounded-2xl", "px-5", "font-semibold", "sm:h-14", "sm:px-6", "text-white", "ring-1", "ring-white/30", "transition", "hover:bg-white/10", 3, "routerLink"], ["aria-live", "polite", 1, "mt-9", "flex", "items-center", "justify-center", "gap-4", "lg:justify-start"], [1, "text-left"], [1, "text-xs", "text-white/60"], [1, "font-display", "text-xl", "font-bold", "leading-tight"], [1, "ml-1", "text-marigold-400"], [1, "mt-0.5", "hidden", "text-sm", "text-white/65", "sm:block"], [1, "inline-flex", "h-11", "items-center", "gap-2", "rounded-full", "bg-white", "px-5", "text-sm", "font-bold", "text-forest-950", "transition", "hover:bg-marigold-300", "active:scale-95", 3, "routerLink", "queryParams"], [1, "fa-solid", "fa-plus", "text-xs"], [1, "mt-5", "flex", "items-center", "justify-center", "gap-3", "lg:justify-start"], ["type", "button", "aria-label", "Previous dish", 1, "grid", "h-10", "w-10", "place-items-center", "rounded-full", "ring-1", "ring-white/30", "hover:bg-white/10", 3, "click"], [1, "fa-solid", "fa-chevron-left", "text-xs"], ["role", "tablist", "aria-label", "Choose a featured dish", 1, "flex", "items-center", "gap-2"], ["type", "button", "role", "tab", 1, "relative", "h-1.5", "overflow-hidden", "rounded-full", "bg-white/25", "transition-all", "duration-300", 3, "class"], ["type", "button", "aria-label", "Next dish", 1, "grid", "h-10", "w-10", "place-items-center", "rounded-full", "ring-1", "ring-white/30", "hover:bg-white/10", 3, "click"], [1, "fa-solid", "fa-chevron-right", "text-xs"], ["aria-hidden", "true", 1, "relative", "order-1", "mx-auto", "aspect-square", "w-[min(78vw,560px)]", "lg:order-2", "lg:w-[min(46vw,600px)]"], [1, "spin-slow-rev", "absolute", "-inset-[7%]", "rounded-full", "border", "border-dashed", "border-white/25"], [1, "absolute", "inset-[6%]", "rounded-full", "bg-white/[0.06]", "ring-1", "ring-white/10"], [1, "absolute", "inset-0", "transition-all", "duration-[1200ms]", "ease-[cubic-bezier(.2,.8,.2,1)]", "motion-reduce:transition-none", 3, "class"], ["aria-hidden", "true", 1, "absolute", "inset-0", "-z-10", "transition-opacity", "duration-[1200ms]", "motion-reduce:transition-none"], ["type", "button", "role", "tab", 1, "relative", "h-1.5", "overflow-hidden", "rounded-full", "bg-white/25", "transition-all", "duration-300", 3, "click"], [1, "progress-fill", "absolute", "inset-0", "rounded-full", "bg-marigold-400", 3, "animation-play-state"], [1, "progress-fill", "absolute", "inset-0", "rounded-full", "bg-marigold-400", 3, "animationend"], [1, "absolute", "inset-0", "transition-all", "duration-[1200ms]", "ease-[cubic-bezier(.2,.8,.2,1)]", "motion-reduce:transition-none"], ["alt", "", "width", "600", "height", "600", 1, "spin-slow", "h-full", "w-full", "object-contain", "drop-shadow-[0_30px_40px_rgba(0,0,0,.45)]", 3, "src"]], template: function HeroSlider_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275conditionalCreate(0, HeroSlider_Conditional_0_Template, 49, 17, "section", 0);
    }
    if (rf & 2) {
      \u0275\u0275conditional(ctx.slides().length ? 0 : -1);
    }
  }, dependencies: [RouterLink, DishMarquee, CurrencyPipe], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(HeroSlider, [{
    type: Component,
    args: [{ selector: "app-hero-slider", imports: [RouterLink, CurrencyPipe, DishMarquee], template: `@if (slides().length) {
<section
  class="relative isolate flex min-h-[100svh] flex-col overflow-hidden text-white"
  aria-roledescription="carousel"
  aria-label="Featured dishes"
  (mouseenter)="paused.set(true)"
  (mouseleave)="paused.set(false)"
  (focusin)="paused.set(true)"
  (focusout)="paused.set(false)"
  (touchstart)="touchStart($event)"
  (touchend)="touchEnd($event)"
>
  @for (s of slides(); track s.id; let i = $index) {
    <div
      class="absolute inset-0 -z-10 transition-opacity duration-[1200ms] motion-reduce:transition-none"
      [class]="i === active() ? 'opacity-100' : 'opacity-0'"
      [style.background]="bg(s)"
      aria-hidden="true"
    ></div>
  }

  <div class="mx-auto grid w-full max-w-7xl flex-1 items-center gap-2 px-5 pb-6 pt-24 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-10 lg:pt-20">
    <div class="relative z-10 order-2 text-center lg:order-1 lg:text-left">
      <p class="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium ring-1 ring-white/15">
        <i class="fa-solid fa-chair text-marigold-400"></i>
        {{ cart.table() ? 'You are seated at Table ' + cart.table() : 'Welcome to ' + hotel().name }}
      </p>
      <h1 class="mt-5 text-[clamp(2.3rem,5.2vw,4.6rem)] font-extrabold leading-[0.98] tracking-[-0.03em]">
        Order from your table.<br />
        <span class="text-marigold-400">We bring it over.</span>
      </h1>
      <p class="mx-auto mt-5 max-w-lg text-base leading-relaxed text-white/75 sm:text-lg lg:mx-0">
        Pick your dishes from the menu, send the order to the counter and track it until it reaches you. Pay when you are done.
      </p>

      <div class="mt-7 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
        <a [routerLink]="base() + '/menu'" class="inline-flex h-12 items-center gap-2 rounded-2xl bg-marigold-400 px-6 font-display text-base sm:h-14 sm:px-7 sm:text-lg font-extrabold text-forest-950 shadow-[0_8px_0_-2px_#c98600] transition hover:bg-marigold-300 active:translate-y-1 active:shadow-none">
          View the menu <i class="fa-solid fa-arrow-right text-sm"></i>
        </a>
        <a [routerLink]="base()" fragment="how" class="inline-flex h-12 items-center rounded-2xl px-5 font-semibold sm:h-14 sm:px-6 text-white ring-1 ring-white/30 transition hover:bg-white/10">How it works</a>
      </div>

      <div class="mt-9 flex items-center justify-center gap-4 lg:justify-start" aria-live="polite">
        <div class="text-left">
          <p class="text-xs text-white/60">Now showing</p>
          <p class="font-display text-xl font-bold leading-tight">
            {{ dish().name }}
            <span class="ml-1 text-marigold-400">{{ dish().portions.length > 1 ? 'from ' : '' }}{{ from(dish()) | currency: 'INR' : 'symbol-narrow' : '1.0-0' }}</span>
          </p>
          <p class="mt-0.5 hidden text-sm text-white/65 sm:block">{{ current().line }}</p>
        </div>
        <a [routerLink]="base() + '/menu'" [queryParams]="{ q: dish().name }" class="inline-flex h-11 items-center gap-2 rounded-full bg-white px-5 text-sm font-bold text-forest-950 transition hover:bg-marigold-300 active:scale-95" [attr.aria-label]="'Order ' + dish().name">
          <i class="fa-solid fa-plus text-xs"></i> Order
        </a>
      </div>

      <div class="mt-5 flex items-center justify-center gap-3 lg:justify-start">
        <button type="button" (click)="prev()" class="grid h-10 w-10 place-items-center rounded-full ring-1 ring-white/30 hover:bg-white/10" aria-label="Previous dish"><i class="fa-solid fa-chevron-left text-xs"></i></button>
        <div class="flex items-center gap-2" role="tablist" aria-label="Choose a featured dish">
          @for (s of slides(); track s.id; let i = $index) {
            <button
              type="button"
              role="tab"
              (click)="go(i)"
              class="relative h-1.5 overflow-hidden rounded-full bg-white/25 transition-all duration-300"
              [class]="i === active() ? 'w-14' : 'w-6 hover:bg-white/40'"
              [attr.aria-selected]="i === active()"
              [attr.aria-label]="s.dish.name"
            >
              @if (i === active()) {
                <span class="progress-fill absolute inset-0 rounded-full bg-marigold-400" [style.animation-play-state]="paused() ? 'paused' : 'running'" (animationend)="next()"></span>
              }
            </button>
          }
        </div>
        <button type="button" (click)="next()" class="grid h-10 w-10 place-items-center rounded-full ring-1 ring-white/30 hover:bg-white/10" aria-label="Next dish"><i class="fa-solid fa-chevron-right text-xs"></i></button>
      </div>
    </div>

    <div class="relative order-1 mx-auto aspect-square w-[min(78vw,560px)] lg:order-2 lg:w-[min(46vw,600px)]" aria-hidden="true">
      <div class="spin-slow-rev absolute -inset-[7%] rounded-full border border-dashed border-white/25"></div>
      <div class="absolute inset-[6%] rounded-full bg-white/[0.06] ring-1 ring-white/10"></div>
      @for (s of slides(); track s.id; let i = $index) {
        <div
          class="absolute inset-0 transition-all duration-[1200ms] ease-[cubic-bezier(.2,.8,.2,1)] motion-reduce:transition-none"
          [class]="i === active() ? 'scale-100 rotate-0 opacity-100' : 'scale-75 -rotate-[28deg] opacity-0'"
        >
          <img [src]="image(s.dish)" alt="" width="600" height="600" class="spin-slow h-full w-full object-contain drop-shadow-[0_30px_40px_rgba(0,0,0,.45)]" [attr.fetchpriority]="i === 0 ? 'high' : null" />
        </div>
      }
    </div>
  </div>

  <app-dish-marquee />
</section>
}
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(HeroSlider, { className: "HeroSlider", filePath: "src/app/features/customer/components/hero-slider/hero-slider.ts", lineNumber: 31 });
})();

// src/app/features/customer/components/qr-art/qr-art.ts
function QrArt_For_8_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElementStart(0, "g", 5);
    \u0275\u0275domElement(1, "path", 11)(2, "rect", 12);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const f_r1 = ctx.$implicit;
    \u0275\u0275attribute("transform", "translate(" + f_r1[0] + " " + f_r1[1] + ")");
  }
}
function QrArt_For_11_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275namespaceSVG();
    \u0275\u0275domElement(0, "rect", 6);
  }
  if (rf & 2) {
    const c_r2 = ctx.$implicit;
    \u0275\u0275attribute("x", c_r2.x)("y", c_r2.y);
  }
}
var N = 25;
function buildCells() {
  let seed = 20261007;
  const rnd = () => (seed = seed * 1664525 + 1013904223 >>> 0) / 4294967296;
  const inFinder = (x, y) => x < 8 && y < 8 || x >= N - 8 && y < 8 || x < 8 && y >= N - 8;
  const cells = [];
  for (let y = 0; y < N; y++) {
    for (let x = 0; x < N; x++) {
      if (!inFinder(x, y) && rnd() > 0.52)
        cells.push({ x, y });
    }
  }
  return cells;
}
var QrArt = class _QrArt {
  table = input(5, ...ngDevMode ? [{ debugName: "table" }] : (
    /* istanbul ignore next */
    []
  ));
  cells = buildCells();
  finders = [[0, 0], [N - 7, 0], [0, N - 7]];
  static \u0275fac = function QrArt_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _QrArt)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _QrArt, selectors: [["app-qr-art"]], inputs: { table: [1, "table"] }, decls: 17, vars: 1, consts: [[1, "relative", "mx-auto", "w-[min(78vw,330px)]", "-rotate-3", "rounded-[28px]", "bg-white", "p-6", "text-center", "text-forest-950", "shadow-[0_30px_60px_-20px_rgba(7,38,34,.55)]"], [1, "font-display", "text-2xl", "font-extrabold", "leading-tight"], [1, "text-sm", "text-muted"], ["viewBox", "-1 -1 27 27", "role", "img", "aria-label", "Sample QR code for the table", 1, "mx-auto", "mt-4", "block", "w-full"], ["x", "-1", "y", "-1", "width", "27", "height", "27", "fill", "#fff"], ["fill", "#0c3530"], ["width", "1", "height", "1"], ["cx", "12.5", "cy", "12.5", "r", "3.6", "fill", "#fff"], ["cx", "12.5", "cy", "12.5", "r", "2.8", "fill", "#f5a300"], [1, "mt-4", "inline-flex", "items-center", "gap-2", "rounded-full", "bg-forest-900", "px-5", "py-2", "font-display", "text-lg", "font-bold", "text-white"], [1, "fa-solid", "fa-chair", "text-marigold-400", "text-sm"], ["fill-rule", "evenodd", "d", "M0 0h7v7H0zM1 1v5h5V1z"], ["x", "2", "y", "2", "width", "3", "height", "3"]], template: function QrArt_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275domElementStart(0, "div", 0)(1, "p", 1);
      \u0275\u0275text(2, "Scan to order");
      \u0275\u0275domElementEnd();
      \u0275\u0275domElementStart(3, "p", 2);
      \u0275\u0275text(4, "No app. No waiting.");
      \u0275\u0275domElementEnd();
      \u0275\u0275namespaceSVG();
      \u0275\u0275domElementStart(5, "svg", 3);
      \u0275\u0275domElement(6, "rect", 4);
      \u0275\u0275repeaterCreate(7, QrArt_For_8_Template, 3, 1, ":svg:g", 5, \u0275\u0275repeaterTrackByIndex);
      \u0275\u0275domElementStart(9, "g", 5);
      \u0275\u0275repeaterCreate(10, QrArt_For_11_Template, 1, 2, ":svg:rect", 6, \u0275\u0275repeaterTrackByIndex);
      \u0275\u0275domElementEnd();
      \u0275\u0275domElement(12, "circle", 7)(13, "circle", 8);
      \u0275\u0275domElementEnd();
      \u0275\u0275namespaceHTML();
      \u0275\u0275domElementStart(14, "p", 9);
      \u0275\u0275domElement(15, "i", 10);
      \u0275\u0275text(16);
      \u0275\u0275domElementEnd()();
    }
    if (rf & 2) {
      \u0275\u0275advance(7);
      \u0275\u0275repeater(ctx.finders);
      \u0275\u0275advance(3);
      \u0275\u0275repeater(ctx.cells);
      \u0275\u0275advance(6);
      \u0275\u0275textInterpolate1(" Table ", ctx.table(), " ");
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(QrArt, [{
    type: Component,
    args: [{ selector: "app-qr-art", template: `<div class="relative mx-auto w-[min(78vw,330px)] -rotate-3 rounded-[28px] bg-white p-6 text-center text-forest-950 shadow-[0_30px_60px_-20px_rgba(7,38,34,.55)]">
  <p class="font-display text-2xl font-extrabold leading-tight">Scan to order</p>
  <p class="text-sm text-muted">No app. No waiting.</p>
  <svg viewBox="-1 -1 27 27" class="mx-auto mt-4 block w-full" role="img" aria-label="Sample QR code for the table">
    <rect x="-1" y="-1" width="27" height="27" fill="#fff" />
    @for (f of finders; track $index) {
      <g [attr.transform]="'translate(' + f[0] + ' ' + f[1] + ')'" fill="#0c3530">
        <path fill-rule="evenodd" d="M0 0h7v7H0zM1 1v5h5V1z" />
        <rect x="2" y="2" width="3" height="3" />
      </g>
    }
    <g fill="#0c3530">
      @for (c of cells; track $index) { <rect [attr.x]="c.x" [attr.y]="c.y" width="1" height="1" /> }
    </g>
    <circle cx="12.5" cy="12.5" r="3.6" fill="#fff" />
    <circle cx="12.5" cy="12.5" r="2.8" fill="#f5a300" />
  </svg>
  <p class="mt-4 inline-flex items-center gap-2 rounded-full bg-forest-900 px-5 py-2 font-display text-lg font-bold text-white">
    <i class="fa-solid fa-chair text-marigold-400 text-sm"></i> Table {{ table() }}
  </p>
</div>
` }]
  }], null, { table: [{ type: Input, args: [{ isSignal: true, alias: "table", required: false }] }] });
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(QrArt, { className: "QrArt", filePath: "src/app/features/customer/components/qr-art/qr-art.ts", lineNumber: 24 });
})();

// src/app/features/customer/pages/home/home.ts
var _c06 = (a0) => ({ cat: a0 });
var _forTrack05 = ($index, $item) => $item.id;
var _forTrack12 = ($index, $item) => $item.pk;
var _forTrack22 = ($index, $item) => $item.title;
function Home_Conditional_0_Conditional_7_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 5);
    \u0275\u0275text(1);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(ctx_r1.hotel().tagline);
  }
}
function Home_Conditional_0_Conditional_17_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 13);
    \u0275\u0275element(1, "i", 22);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("routerLink", ctx_r1.base() + "/orders");
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1(" ", ctx_r1.orders.outbox().length, " order not sent yet. Tap to check.");
  }
}
function Home_Conditional_0_Conditional_18_For_4_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "p", 24)(1, "span");
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "span", 25);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()();
  }
  if (rf & 2) {
    const o_r3 = ctx.$implicit;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(o_r3.id);
    \u0275\u0275advance();
    \u0275\u0275classMap(o_r3.status === "preparing" ? "bg-marigold-300/50 text-marigold-600" : "bg-paper text-muted");
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(o_r3.status === "preparing" ? "Preparing" : o_r3.seen ? "Received" : "Sent");
  }
}
function Home_Conditional_0_Conditional_18_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "a", 14)(1, "p", 23);
    \u0275\u0275text(2, "In progress");
    \u0275\u0275elementEnd();
    \u0275\u0275repeaterCreate(3, Home_Conditional_0_Conditional_18_For_4_Template, 5, 4, "p", 24, _forTrack12);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275property("routerLink", ctx_r1.base() + "/orders");
    \u0275\u0275advance(3);
    \u0275\u0275repeater(ctx_r1.running());
  }
}
function Home_Conditional_0_For_24_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 18)(1, "a", 26);
    \u0275\u0275element(2, "img", 27);
    \u0275\u0275elementStart(3, "span", 28);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const c_r4 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", c_r4.tint);
    \u0275\u0275property("routerLink", ctx_r1.base() + "/menu")("queryParams", \u0275\u0275pureFunction1(6, _c06, c_r4.id));
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r1.cover(c_r4), \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(c_r4.name);
  }
}
function Home_Conditional_0_For_30_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-dish-card", 21);
  }
  if (rf & 2) {
    const d_r5 = ctx.$implicit;
    \u0275\u0275property("dish", d_r5);
  }
}
function Home_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275elementStart(0, "div", 0)(1, "section", 1);
    \u0275\u0275element(2, "div", 2);
    \u0275\u0275elementStart(3, "p", 3);
    \u0275\u0275text(4, "Welcome to");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "h1", 4);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275conditionalCreate(7, Home_Conditional_0_Conditional_7_Template, 2, 1, "p", 5);
    \u0275\u0275elementStart(8, "p", 6);
    \u0275\u0275element(9, "i", 7);
    \u0275\u0275text(10);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(11, "div", 8)(12, "a", 9);
    \u0275\u0275element(13, "i", 10);
    \u0275\u0275text(14, " Open the menu");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(15, "button", 11);
    \u0275\u0275listener("click", function Home_Conditional_0_Template_button_click_15_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.callWaiter());
    });
    \u0275\u0275element(16, "i", 12);
    \u0275\u0275elementEnd()()();
    \u0275\u0275conditionalCreate(17, Home_Conditional_0_Conditional_17_Template, 3, 2, "a", 13);
    \u0275\u0275conditionalCreate(18, Home_Conditional_0_Conditional_18_Template, 5, 1, "a", 14);
    \u0275\u0275elementStart(19, "section", 15)(20, "h2", 16);
    \u0275\u0275text(21, "Categories");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(22, "ul", 17);
    \u0275\u0275repeaterCreate(23, Home_Conditional_0_For_24_Template, 5, 8, "li", 18, _forTrack05);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(25, "section", 19)(26, "h2", 16);
    \u0275\u0275text(27, "Most ordered");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(28, "div", 20);
    \u0275\u0275repeaterCreate(29, Home_Conditional_0_For_30_Template, 1, 1, "app-dish-card", 21, _forTrack05);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(6);
    \u0275\u0275textInterpolate(ctx_r1.hotel().name);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.hotel().tagline ? 7 : -1);
    \u0275\u0275advance(3);
    \u0275\u0275textInterpolate1(" Table ", ctx_r1.cart.table());
    \u0275\u0275advance(2);
    \u0275\u0275property("routerLink", ctx_r1.base() + "/menu");
    \u0275\u0275advance(5);
    \u0275\u0275conditional(ctx_r1.orders.outbox().length ? 17 : -1);
    \u0275\u0275advance();
    \u0275\u0275conditional(ctx_r1.running().length ? 18 : -1);
    \u0275\u0275advance(5);
    \u0275\u0275repeater(ctx_r1.categories());
    \u0275\u0275advance(6);
    \u0275\u0275repeater(ctx_r1.popular());
  }
}
function Home_Conditional_1_For_13_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li")(1, "a", 56);
    \u0275\u0275element(2, "img", 57);
    \u0275\u0275elementStart(3, "span", 58);
    \u0275\u0275text(4);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(5, "span", 59);
    \u0275\u0275text(6);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const c_r6 = ctx.$implicit;
    const ctx_r1 = \u0275\u0275nextContext(2);
    \u0275\u0275advance();
    \u0275\u0275styleProp("background", c_r6.tint);
    \u0275\u0275property("routerLink", ctx_r1.base() + "/menu")("queryParams", \u0275\u0275pureFunction1(7, _c06, c_r6.id));
    \u0275\u0275advance();
    \u0275\u0275property("src", ctx_r1.cover(c_r6), \u0275\u0275sanitizeUrl);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(c_r6.name);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate1("", c_r6.count, " dishes");
  }
}
function Home_Conditional_1_For_22_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "div", 40);
    \u0275\u0275element(1, "app-dish-card", 60);
    \u0275\u0275elementEnd();
  }
  if (rf & 2) {
    const d_r7 = ctx.$implicit;
    \u0275\u0275advance();
    \u0275\u0275property("dish", d_r7);
  }
}
function Home_Conditional_1_For_31_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275elementStart(0, "li", 47)(1, "span", 61);
    \u0275\u0275text(2);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(3, "div")(4, "h3", 62);
    \u0275\u0275element(5, "i");
    \u0275\u0275text(6);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(7, "p", 63);
    \u0275\u0275text(8);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const s_r8 = ctx.$implicit;
    const \u0275$index_147_r9 = ctx.$index;
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(\u0275$index_147_r9 + 1);
    \u0275\u0275advance(3);
    \u0275\u0275classMap(\u0275\u0275interpolate1("fa-solid ", s_r8.icon, " text-sm text-marigold-400"));
    \u0275\u0275advance();
    \u0275\u0275textInterpolate(s_r8.title);
    \u0275\u0275advance(2);
    \u0275\u0275textInterpolate(s_r8.text);
  }
}
function Home_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275element(0, "app-hero-slider");
    \u0275\u0275elementStart(1, "section", 29)(2, "div", 30)(3, "div")(4, "h2", 31);
    \u0275\u0275text(5, "What are you in the mood for?");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(6, "p", 32);
    \u0275\u0275text(7, "Pick a category and jump straight to those dishes.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(8, "a", 33);
    \u0275\u0275text(9, " Full menu ");
    \u0275\u0275element(10, "i", 34);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(11, "ul", 35);
    \u0275\u0275repeaterCreate(12, Home_Conditional_1_For_13_Template, 7, 9, "li", null, _forTrack05);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(14, "section", 36)(15, "div", 37)(16, "h2", 38);
    \u0275\u0275text(17, "Most ordered at this hotel");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(18, "p", 32);
    \u0275\u0275text(19, "The dishes guests add again and again.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(20, "div", 39);
    \u0275\u0275repeaterCreate(21, Home_Conditional_1_For_22_Template, 2, 1, "div", 40, _forTrack05);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(23, "section", 41);
    \u0275\u0275element(24, "div", 42);
    \u0275\u0275elementStart(25, "div", 43)(26, "div", 44)(27, "h2", 45);
    \u0275\u0275text(28, "From scan to bill in four steps");
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(29, "ol", 46);
    \u0275\u0275repeaterCreate(30, Home_Conditional_1_For_31_Template, 9, 6, "li", 47, _forTrack22);
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(32, "div", 48);
    \u0275\u0275element(33, "app-qr-art", 49);
    \u0275\u0275elementEnd()()();
    \u0275\u0275elementStart(34, "section", 50)(35, "div", 51)(36, "div")(37, "h2", 52);
    \u0275\u0275text(38);
    \u0275\u0275elementEnd();
    \u0275\u0275elementStart(39, "p", 53);
    \u0275\u0275text(40, "Start with a drink while you decide.");
    \u0275\u0275elementEnd()();
    \u0275\u0275elementStart(41, "a", 54);
    \u0275\u0275text(42, " Open the menu ");
    \u0275\u0275element(43, "i", 55);
    \u0275\u0275elementEnd()()();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(8);
    \u0275\u0275property("routerLink", ctx_r1.base() + "/menu");
    \u0275\u0275advance(4);
    \u0275\u0275repeater(ctx_r1.categories());
    \u0275\u0275advance(9);
    \u0275\u0275repeater(ctx_r1.popular());
    \u0275\u0275advance(9);
    \u0275\u0275repeater(ctx_r1.steps);
    \u0275\u0275advance(3);
    \u0275\u0275property("table", ctx_r1.cart.table() || 1);
    \u0275\u0275advance(5);
    \u0275\u0275textInterpolate1("Table ", ctx_r1.cart.table(), " is ready when you are.");
    \u0275\u0275advance(3);
    \u0275\u0275property("routerLink", ctx_r1.base() + "/menu");
  }
}
var Home = class _Home {
  cart = inject(CartService);
  vp = inject(ViewportService);
  orders = inject(OrderService);
  notify = inject(NotificationService);
  hotel = inject(MenuService).hotel;
  running = computed(() => this.orders.myOrders().filter((o) => o.status !== "served"), ...ngDevMode ? [{ debugName: "running" }] : (
    /* istanbul ignore next */
    []
  ));
  async callWaiter() {
    try {
      await this.orders.callWaiter();
      this.notify.info(`A waiter is on the way to Table ${this.cart.table()}.`, "Waiter called");
    } catch (e) {
      this.notify.error(e.message);
    }
  }
  menu = inject(MenuService);
  base = this.menu.base;
  cover = (c) => this.menu.coverOf(c);
  categories = computed(() => this.menu.categories().map((c) => __spreadProps(__spreadValues({}, c), { count: this.menu.dishes().filter((d) => d.category === c.id).length })).filter((c) => c.count > 0), ...ngDevMode ? [{ debugName: "categories" }] : (
    /* istanbul ignore next */
    []
  ));
  popular = computed(() => {
    const ok = this.menu.dishes().filter((d) => d.available);
    const best = ok.filter((d) => d.bestseller);
    return (best.length ? best : ok).slice(0, 6);
  }, ...ngDevMode ? [{ debugName: "popular" }] : (
    /* istanbul ignore next */
    []
  ));
  steps = [
    { icon: "fa-qrcode", title: "Scan the QR on your table", text: "Open your phone camera and point it at the code. The menu for this hotel opens in the browser." },
    { icon: "fa-utensils", title: "Pick your dishes", text: "Browse by category, filter vegetarian dishes and add what you like with the prices in front of you." },
    { icon: "fa-bell-concierge", title: "Send the order", text: "The counter is notified straight away with your table number and the kitchen starts cooking." },
    { icon: "fa-receipt", title: "Eat, then pay", text: "Order more any time on the same bill. When you are done, pay by UPI, card or cash and get the bill." }
  ];
  static \u0275fac = function Home_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _Home)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _Home, selectors: [["app-home"]], decls: 2, vars: 1, consts: [[1, "space-y-6", "px-4", "pb-4", "pt-4"], [1, "relative", "overflow-hidden", "rounded-[28px]", "bg-forest-900", "p-5", "text-white"], [1, "pointer-events-none", "absolute", "-right-10", "-top-10", "h-40", "w-40", "rounded-full", "bg-marigold-500/20", "blur-2xl"], [1, "text-sm", "text-white/70"], [1, "font-display", "text-[1.7rem]", "font-extrabold", "leading-tight"], [1, "mt-1", "text-sm", "text-white/70"], [1, "mt-3", "inline-flex", "items-center", "gap-2", "rounded-full", "bg-white/12", "px-3.5", "py-1.5", "text-sm", "font-semibold"], [1, "fa-solid", "fa-chair", "text-marigold-400"], [1, "mt-4", "grid", "grid-cols-[1fr_auto]", "gap-2.5"], [1, "inline-flex", "h-12", "items-center", "justify-center", "gap-2", "rounded-2xl", "bg-marigold-400", "font-display", "font-extrabold", "text-forest-950", "active:scale-[.98]", 3, "routerLink"], [1, "fa-solid", "fa-utensils", "text-sm"], ["type", "button", "aria-label", "Call a waiter", 1, "grid", "h-12", "w-12", "place-items-center", "rounded-2xl", "bg-white/12", "text-lg", "active:scale-95", 3, "click"], [1, "fa-solid", "fa-bell"], [1, "flex", "items-center", "gap-3", "rounded-2xl", "bg-chili-500/10", "px-4", "py-3", "text-sm", "font-semibold", "text-chili-600", 3, "routerLink"], [1, "block", "rounded-2xl", "border", "border-line", "bg-white", "p-4", 3, "routerLink"], ["aria-label", "Categories"], [1, "text-lg", "font-extrabold"], [1, "no-scrollbar", "-mx-4", "mt-3", "flex", "gap-3", "overflow-x-auto", "px-4", "pb-1"], [1, "shrink-0"], ["aria-label", "Popular dishes"], [1, "mt-3", "space-y-3"], ["layout", "row", 3, "dish"], [1, "fa-solid", "fa-cloud-arrow-up"], [1, "text-xs", "font-bold", "uppercase", "tracking-wide", "text-muted"], [1, "mt-1.5", "flex", "items-center", "justify-between", "text-sm", "font-semibold"], [1, "rounded-full", "px-3", "py-1", "text-xs", "font-bold"], [1, "flex", "w-24", "flex-col", "items-center", "rounded-3xl", "p-3", "text-center", "active:scale-95", 3, "routerLink", "queryParams"], ["alt", "", "width", "64", "height", "64", 1, "h-16", "w-16", "object-contain", 3, "src"], [1, "mt-1.5", "text-xs", "font-bold", "leading-tight"], ["aria-labelledby", "cats-title", 1, "mx-auto", "max-w-7xl", "px-5", "py-16", "sm:px-8", "lg:py-20"], [1, "flex", "flex-wrap", "items-end", "justify-between", "gap-4"], ["id", "cats-title", 1, "text-3xl", "font-extrabold", "sm:text-4xl"], [1, "mt-2", "max-w-xl", "text-muted"], [1, "inline-flex", "h-11", "items-center", "gap-2", "rounded-full", "border-2", "border-forest-900", "px-5", "text-sm", "font-bold", "text-forest-900", "transition", "hover:bg-forest-900", "hover:text-white", 3, "routerLink"], [1, "fa-solid", "fa-arrow-right", "text-xs"], [1, "mt-9", "grid", "grid-cols-2", "gap-3", "sm:grid-cols-4", "sm:gap-4", "lg:grid-cols-7"], ["aria-labelledby", "popular-title", 1, "bg-white", "py-16", "lg:py-20"], [1, "mx-auto", "max-w-7xl", "px-5", "sm:px-8"], ["id", "popular-title", 1, "text-3xl", "font-extrabold", "sm:text-4xl"], [1, "no-scrollbar", "mx-auto", "mt-9", "flex", "max-w-7xl", "snap-x", "snap-mandatory", "gap-4", "overflow-x-auto", "px-5", "pb-4", "sm:px-8", "lg:grid", "lg:grid-cols-3", "lg:overflow-visible", "xl:gap-5"], [1, "w-[17rem]", "shrink-0", "snap-start", "sm:w-[19rem]", "lg:w-auto"], ["id", "how", "aria-labelledby", "how-title", 1, "relative", "scroll-mt-16", "overflow-hidden", "bg-forest-900", "py-16", "text-white", "lg:py-24"], [1, "pointer-events-none", "absolute", "-left-24", "top-10", "h-96", "w-96", "rounded-full", "bg-marigold-500/15", "blur-3xl"], [1, "relative", "mx-auto", "grid", "max-w-7xl", "items-center", "gap-14", "px-5", "sm:px-8", "lg:grid-cols-[1fr_1.1fr]", "lg:gap-20"], [1, "order-2", "lg:order-1"], ["id", "how-title", 1, "text-3xl", "font-extrabold", "sm:text-4xl", "lg:text-5xl"], [1, "relative", "mt-10", "space-y-8", "before:absolute", "before:bottom-4", "before:left-[21px]", "before:top-4", "before:w-px", "before:bg-white/20"], [1, "relative", "flex", "gap-5"], [1, "order-1", "lg:order-2"], [3, "table"], [1, "mx-auto", "max-w-7xl", "px-5", "py-16", "sm:px-8", "lg:py-20"], [1, "flex", "flex-col", "items-center", "justify-between", "gap-6", "rounded-[32px]", "bg-marigold-400", "px-7", "py-10", "text-center", "text-forest-950", "sm:flex-row", "sm:px-12", "sm:text-left"], [1, "text-3xl", "font-extrabold", "sm:text-4xl"], [1, "mt-1.5", "text-forest-950/75"], [1, "inline-flex", "h-14", "shrink-0", "items-center", "gap-2", "rounded-2xl", "bg-forest-900", "px-8", "font-display", "text-lg", "font-extrabold", "text-white", "transition", "hover:bg-forest-800", 3, "routerLink"], [1, "fa-solid", "fa-arrow-right", "text-sm"], [1, "group", "flex", "h-full", "flex-col", "items-center", "rounded-[28px]", "p-4", "text-center", "transition", "duration-300", "hover:-translate-y-1", "hover:shadow-[0_18px_36px_-18px_rgba(12,53,48,.45)]", 3, "routerLink", "queryParams"], ["alt", "", "width", "120", "height", "120", "loading", "lazy", 1, "h-24", "w-24", "object-contain", "transition", "duration-500", "group-hover:rotate-12", "group-hover:scale-110", "sm:h-28", "sm:w-28", 3, "src"], [1, "mt-3", "font-display", "text-[1.02rem]", "font-bold", "leading-tight"], [1, "mt-0.5", "text-xs", "text-ink/60"], ["layout", "tile", 3, "dish"], [1, "relative", "z-10", "grid", "h-11", "w-11", "shrink-0", "place-items-center", "rounded-full", "bg-marigold-400", "font-display", "text-lg", "font-extrabold", "text-forest-950", "ring-8", "ring-forest-900"], [1, "flex", "items-center", "gap-2", "font-display", "text-xl", "font-bold"], [1, "mt-1", "max-w-md", "leading-relaxed", "text-white/70"]], template: function Home_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275conditionalCreate(0, Home_Conditional_0_Template, 31, 6, "div", 0)(1, Home_Conditional_1_Template, 44, 4);
    }
    if (rf & 2) {
      \u0275\u0275conditional(ctx.vp.phone() ? 0 : 1);
    }
  }, dependencies: [RouterLink, HeroSlider, DishCard, QrArt], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(Home, [{
    type: Component,
    args: [{ selector: "app-home", imports: [RouterLink, HeroSlider, DishCard, QrArt], template: `@if (vp.phone()) {
  <div class="space-y-6 px-4 pb-4 pt-4">
    <section class="relative overflow-hidden rounded-[28px] bg-forest-900 p-5 text-white">
      <div class="pointer-events-none absolute -right-10 -top-10 h-40 w-40 rounded-full bg-marigold-500/20 blur-2xl"></div>
      <p class="text-sm text-white/70">Welcome to</p>
      <h1 class="font-display text-[1.7rem] font-extrabold leading-tight">{{ hotel().name }}</h1>
      @if (hotel().tagline) { <p class="mt-1 text-sm text-white/70">{{ hotel().tagline }}</p> }
      <p class="mt-3 inline-flex items-center gap-2 rounded-full bg-white/12 px-3.5 py-1.5 text-sm font-semibold"><i class="fa-solid fa-chair text-marigold-400"></i> Table {{ cart.table() }}</p>
      <div class="mt-4 grid grid-cols-[1fr_auto] gap-2.5">
        <a [routerLink]="base() + '/menu'" class="inline-flex h-12 items-center justify-center gap-2 rounded-2xl bg-marigold-400 font-display font-extrabold text-forest-950 active:scale-[.98]"><i class="fa-solid fa-utensils text-sm"></i> Open the menu</a>
        <button type="button" (click)="callWaiter()" class="grid h-12 w-12 place-items-center rounded-2xl bg-white/12 text-lg active:scale-95" aria-label="Call a waiter"><i class="fa-solid fa-bell"></i></button>
      </div>
    </section>

    @if (orders.outbox().length) {
      <a [routerLink]="base() + '/orders'" class="flex items-center gap-3 rounded-2xl bg-chili-500/10 px-4 py-3 text-sm font-semibold text-chili-600"><i class="fa-solid fa-cloud-arrow-up"></i> {{ orders.outbox().length }} order not sent yet. Tap to check.</a>
    }
    @if (running().length) {
      <a [routerLink]="base() + '/orders'" class="block rounded-2xl border border-line bg-white p-4">
        <p class="text-xs font-bold uppercase tracking-wide text-muted">In progress</p>
        @for (o of running(); track o.pk) {
          <p class="mt-1.5 flex items-center justify-between text-sm font-semibold">
            <span>{{ o.id }}</span>
            <span class="rounded-full px-3 py-1 text-xs font-bold" [class]="o.status === 'preparing' ? 'bg-marigold-300/50 text-marigold-600' : 'bg-paper text-muted'">{{ o.status === 'preparing' ? 'Preparing' : o.seen ? 'Received' : 'Sent' }}</span>
          </p>
        }
      </a>
    }

    <section aria-label="Categories">
      <h2 class="text-lg font-extrabold">Categories</h2>
      <ul class="no-scrollbar -mx-4 mt-3 flex gap-3 overflow-x-auto px-4 pb-1">
        @for (c of categories(); track c.id) {
          <li class="shrink-0">
            <a [routerLink]="base() + '/menu'" [queryParams]="{ cat: c.id }" class="flex w-24 flex-col items-center rounded-3xl p-3 text-center active:scale-95" [style.background]="c.tint">
              <img [src]="cover(c)" alt="" width="64" height="64" class="h-16 w-16 object-contain" />
              <span class="mt-1.5 text-xs font-bold leading-tight">{{ c.name }}</span>
            </a>
          </li>
        }
      </ul>
    </section>

    <section aria-label="Popular dishes">
      <h2 class="text-lg font-extrabold">Most ordered</h2>
      <div class="mt-3 space-y-3">
        @for (d of popular(); track d.id) { <app-dish-card [dish]="d" layout="row" /> }
      </div>
    </section>
  </div>
} @else {
<app-hero-slider />

<section class="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20" aria-labelledby="cats-title">
  <div class="flex flex-wrap items-end justify-between gap-4">
    <div>
      <h2 id="cats-title" class="text-3xl font-extrabold sm:text-4xl">What are you in the mood for?</h2>
      <p class="mt-2 max-w-xl text-muted">Pick a category and jump straight to those dishes.</p>
    </div>
    <a [routerLink]="base() + '/menu'" class="inline-flex h-11 items-center gap-2 rounded-full border-2 border-forest-900 px-5 text-sm font-bold text-forest-900 transition hover:bg-forest-900 hover:text-white">
      Full menu <i class="fa-solid fa-arrow-right text-xs"></i>
    </a>
  </div>

  <ul class="mt-9 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4 lg:grid-cols-7">
    @for (c of categories(); track c.id) {
      <li>
        <a
          [routerLink]="base() + '/menu'"
          [queryParams]="{ cat: c.id }"
          class="group flex h-full flex-col items-center rounded-[28px] p-4 text-center transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_36px_-18px_rgba(12,53,48,.45)]"
          [style.background]="c.tint"
        >
          <img [src]="cover(c)" alt="" width="120" height="120" loading="lazy" class="h-24 w-24 object-contain transition duration-500 group-hover:rotate-12 group-hover:scale-110 sm:h-28 sm:w-28" />
          <span class="mt-3 font-display text-[1.02rem] font-bold leading-tight">{{ c.name }}</span>
          <span class="mt-0.5 text-xs text-ink/60">{{ c.count }} dishes</span>
        </a>
      </li>
    }
  </ul>
</section>

<section class="bg-white py-16 lg:py-20" aria-labelledby="popular-title">
  <div class="mx-auto max-w-7xl px-5 sm:px-8">
    <h2 id="popular-title" class="text-3xl font-extrabold sm:text-4xl">Most ordered at this hotel</h2>
    <p class="mt-2 max-w-xl text-muted">The dishes guests add again and again.</p>
  </div>
  <div class="no-scrollbar mx-auto mt-9 flex max-w-7xl snap-x snap-mandatory gap-4 overflow-x-auto px-5 pb-4 sm:px-8 lg:grid lg:grid-cols-3 lg:overflow-visible xl:gap-5">
    @for (d of popular(); track d.id) {
      <div class="w-[17rem] shrink-0 snap-start sm:w-[19rem] lg:w-auto">
        <app-dish-card [dish]="d" layout="tile" />
      </div>
    }
  </div>
</section>

<section id="how" class="relative scroll-mt-16 overflow-hidden bg-forest-900 py-16 text-white lg:py-24" aria-labelledby="how-title">
  <div class="pointer-events-none absolute -left-24 top-10 h-96 w-96 rounded-full bg-marigold-500/15 blur-3xl"></div>
  <div class="relative mx-auto grid max-w-7xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
    <div class="order-2 lg:order-1">
      <h2 id="how-title" class="text-3xl font-extrabold sm:text-4xl lg:text-5xl">From scan to bill in four steps</h2>
      <ol class="relative mt-10 space-y-8 before:absolute before:bottom-4 before:left-[21px] before:top-4 before:w-px before:bg-white/20">
        @for (s of steps; track s.title; let i = $index) {
          <li class="relative flex gap-5">
            <span class="relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full bg-marigold-400 font-display text-lg font-extrabold text-forest-950 ring-8 ring-forest-900">{{ i + 1 }}</span>
            <div>
              <h3 class="flex items-center gap-2 font-display text-xl font-bold"><i class="fa-solid {{ s.icon }} text-sm text-marigold-400"></i>{{ s.title }}</h3>
              <p class="mt-1 max-w-md leading-relaxed text-white/70">{{ s.text }}</p>
            </div>
          </li>
        }
      </ol>
    </div>
    <div class="order-1 lg:order-2">
      <app-qr-art [table]="cart.table() || 1" />
    </div>
  </div>
</section>

<section class="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:py-20">
  <div class="flex flex-col items-center justify-between gap-6 rounded-[32px] bg-marigold-400 px-7 py-10 text-center text-forest-950 sm:flex-row sm:px-12 sm:text-left">
    <div>
      <h2 class="text-3xl font-extrabold sm:text-4xl">Table {{ cart.table() }} is ready when you are.</h2>
      <p class="mt-1.5 text-forest-950/75">Start with a drink while you decide.</p>
    </div>
    <a [routerLink]="base() + '/menu'" class="inline-flex h-14 shrink-0 items-center gap-2 rounded-2xl bg-forest-900 px-8 font-display text-lg font-extrabold text-white transition hover:bg-forest-800">
      Open the menu <i class="fa-solid fa-arrow-right text-sm"></i>
    </a>
  </div>
</section>

}
` }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(Home, { className: "Home", filePath: "src/app/features/customer/pages/home/home.ts", lineNumber: 17 });
})();

// src/app/app.routes.ts
var toHotel = () => {
  const base = inject(MenuService).base();
  return base === "/" ? "staff/login" : base.slice(1);
};
var routes = [
  { path: "", redirectTo: toHotel, pathMatch: "full" },
  {
    path: "h/:slug",
    component: MainLayout,
    children: [
      { path: "", component: Home, title: "Book Your Order" },
      {
        path: "menu",
        loadComponent: () => import("./chunk-HUAI2VTR.js").then((m) => m.Menu),
        title: "Menu"
      },
      {
        path: "orders",
        loadComponent: () => import("./chunk-QUGFDMJB.js").then((m) => m.Orders),
        title: "My orders"
      },
      {
        path: "bill",
        loadComponent: () => import("./chunk-PO6WT56T.js").then((m) => m.Bill),
        title: "Bill"
      }
    ]
  },
  {
    path: "staff",
    loadChildren: () => import("./chunk-CLDRZUXG.js").then((m) => m.STAFF_ROUTES)
  },
  { path: "**", redirectTo: toHotel }
];

// src/app/app.config.ts
var appConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(
      routes,
      withInMemoryScrolling({ scrollPositionRestoration: "top", anchorScrolling: "enabled" }),
      // Saare screens pehle se download: internet jaane par bhi screen badalti hai, aur app jaisi turant khulti hai
      withPreloading(PreloadAllModules)
    ),
    // Kept for when the backend is connected. The customer screens below use static data only.
    provideHttpClient(withInterceptors([HttpInterceptorService])),
    provideAnimations(),
    // PWA: app shell offline cache + push. Dev server (ng serve) me band, `ng build` (production) me chalu
    provideServiceWorker("ngsw-worker.js", {
      enabled: !isDevMode(),
      registrationStrategy: "registerWhenStable:30000"
    }),
    provideToastr({
      positionClass: "toast-top-center",
      timeOut: 2600,
      closeButton: false,
      progressBar: false,
      preventDuplicates: true,
      newestOnTop: true
    })
  ]
};

// src/app/features/shared/components/pwa-banner/pwa-banner.ts
function PwaBanner_Conditional_0_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "div", 0);
    \u0275\u0275domElement(1, "i", 3);
    \u0275\u0275text(2, "No internet. Your order will be sent automatically when you are back online. ");
    \u0275\u0275domElementEnd();
  }
}
function PwaBanner_Conditional_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r1 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "div", 1);
    \u0275\u0275domElement(1, "i", 4);
    \u0275\u0275domElementStart(2, "span", 5);
    \u0275\u0275text(3, "A new version is ready.");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(4, "button", 6);
    \u0275\u0275domListener("click", function PwaBanner_Conditional_1_Template_button_click_4_listener() {
      \u0275\u0275restoreView(_r1);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.pwa.applyUpdate());
    });
    \u0275\u0275text(5, "Update");
    \u0275\u0275domElementEnd()();
  }
}
function PwaBanner_Conditional_2_Conditional_12_Template(rf, ctx) {
  if (rf & 1) {
    \u0275\u0275domElementStart(0, "p", 15);
    \u0275\u0275text(1, " Tap ");
    \u0275\u0275domElement(2, "i", 16);
    \u0275\u0275domElementStart(3, "b");
    \u0275\u0275text(4, "Share");
    \u0275\u0275domElementEnd();
    \u0275\u0275text(5, " in Safari, then ");
    \u0275\u0275domElementStart(6, "b");
    \u0275\u0275text(7, "Add to Home Screen");
    \u0275\u0275domElementEnd();
    \u0275\u0275text(8, ". ");
    \u0275\u0275domElementEnd();
  }
}
function PwaBanner_Conditional_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r3 = \u0275\u0275getCurrentView();
    \u0275\u0275domElementStart(0, "div", 2)(1, "div", 7);
    \u0275\u0275domElement(2, "img", 8);
    \u0275\u0275domElementStart(3, "div", 9)(4, "p", 10);
    \u0275\u0275text(5, "Add to your home screen");
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(6, "p", 11);
    \u0275\u0275text(7, "Order faster next time, like a real app.");
    \u0275\u0275domElementEnd()();
    \u0275\u0275domElementStart(8, "button", 12);
    \u0275\u0275domListener("click", function PwaBanner_Conditional_2_Template_button_click_8_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.install());
    });
    \u0275\u0275text(9);
    \u0275\u0275domElementEnd();
    \u0275\u0275domElementStart(10, "button", 13);
    \u0275\u0275domListener("click", function PwaBanner_Conditional_2_Template_button_click_10_listener() {
      \u0275\u0275restoreView(_r3);
      const ctx_r1 = \u0275\u0275nextContext();
      return \u0275\u0275resetView(ctx_r1.pwa.dismissInstall());
    });
    \u0275\u0275domElement(11, "i", 14);
    \u0275\u0275domElementEnd()();
    \u0275\u0275conditionalCreate(12, PwaBanner_Conditional_2_Conditional_12_Template, 9, 0, "p", 15);
    \u0275\u0275domElementEnd();
  }
  if (rf & 2) {
    const ctx_r1 = \u0275\u0275nextContext();
    \u0275\u0275advance(9);
    \u0275\u0275textInterpolate(ctx_r1.pwa.hasNativePrompt() ? "Install" : "How?");
    \u0275\u0275advance(3);
    \u0275\u0275conditional(ctx_r1.iosHelp() ? 12 : -1);
  }
}
var PwaBanner = class _PwaBanner {
  pwa = inject(PwaService);
  router = inject(Router);
  url = signal(this.router.url, ...ngDevMode ? [{ debugName: "url" }] : (
    /* istanbul ignore next */
    []
  ));
  onCustomer = computed(() => this.url().startsWith("/h/"), ...ngDevMode ? [{ debugName: "onCustomer" }] : (
    /* istanbul ignore next */
    []
  ));
  showInstall = computed(() => this.onCustomer() && this.pwa.canInstall(), ...ngDevMode ? [{ debugName: "showInstall" }] : (
    /* istanbul ignore next */
    []
  ));
  iosHelp = signal(false, ...ngDevMode ? [{ debugName: "iosHelp" }] : (
    /* istanbul ignore next */
    []
  ));
  constructor() {
    this.router.events.pipe(filter((e) => e instanceof NavigationEnd), takeUntilDestroyed()).subscribe((e) => this.url.set(e.urlAfterRedirects));
  }
  async install() {
    if (this.pwa.hasNativePrompt())
      await this.pwa.install();
    else
      this.iosHelp.set(true);
  }
  static \u0275fac = function PwaBanner_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _PwaBanner)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _PwaBanner, selectors: [["app-pwa-banner"]], decls: 3, vars: 3, consts: [["role", "status", 1, "fixed", "inset-x-0", "top-0", "z-[70]", "bg-chili-600", "px-4", "pb-1.5", "pt-[calc(env(safe-area-inset-top)+0.375rem)]", "text-center", "text-xs", "font-semibold", "text-white", "print:hidden"], ["role", "status", 1, "fixed", "inset-x-3", "top-[calc(env(safe-area-inset-top)+0.75rem)]", "z-[70]", "mx-auto", "flex", "max-w-md", "items-center", "gap-3", "rounded-2xl", "bg-forest-900", "px-4", "py-3", "text-sm", "text-white", "shadow-2xl", "ring-1", "ring-white/10", "print:hidden"], ["role", "dialog", "aria-label", "Install the app", 1, "fixed", "inset-x-3", "bottom-[calc(5.25rem+env(safe-area-inset-bottom))]", "z-[45]", "rounded-2xl", "bg-white", "p-3.5", "shadow-[0_16px_40px_-12px_rgba(7,38,34,.45)]", "ring-1", "ring-line", "md:hidden", "print:hidden"], [1, "fa-solid", "fa-wifi", "mr-1.5"], [1, "fa-solid", "fa-arrow-rotate-right", "text-marigold-400"], [1, "flex-1"], ["type", "button", 1, "h-9", "rounded-full", "bg-marigold-400", "px-4", "text-sm", "font-bold", "text-forest-950", 3, "click"], [1, "flex", "items-center", "gap-3"], ["src", "icons/icon-192.png", "alt", "", "width", "48", "height", "48", 1, "h-12", "w-12", "rounded-2xl"], [1, "min-w-0", "flex-1"], [1, "font-display", "text-[15px]", "font-extrabold", "leading-tight"], [1, "text-xs", "text-muted"], ["type", "button", 1, "h-10", "shrink-0", "rounded-full", "bg-forest-900", "px-4", "text-sm", "font-bold", "text-white", 3, "click"], ["type", "button", "aria-label", "Not now", 1, "grid", "h-8", "w-8", "shrink-0", "place-items-center", "rounded-full", "text-muted", "hover:bg-paper", 3, "click"], [1, "fa-solid", "fa-xmark"], [1, "mt-3", "rounded-xl", "bg-paper", "px-3", "py-2.5", "text-[13px]", "leading-snug", "text-forest-900"], [1, "fa-solid", "fa-arrow-up-from-bracket", "mx-0.5"]], template: function PwaBanner_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275conditionalCreate(0, PwaBanner_Conditional_0_Template, 3, 0, "div", 0);
      \u0275\u0275conditionalCreate(1, PwaBanner_Conditional_1_Template, 6, 0, "div", 1);
      \u0275\u0275conditionalCreate(2, PwaBanner_Conditional_2_Template, 13, 2, "div", 2);
    }
    if (rf & 2) {
      \u0275\u0275conditional(!ctx.pwa.online() ? 0 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.pwa.updateReady() ? 1 : -1);
      \u0275\u0275advance();
      \u0275\u0275conditional(ctx.showInstall() ? 2 : -1);
    }
  }, encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(PwaBanner, [{
    type: Component,
    args: [{ selector: "app-pwa-banner", template: `@if (!pwa.online()) {
  <div class="fixed inset-x-0 top-0 z-[70] bg-chili-600 px-4 pb-1.5 pt-[calc(env(safe-area-inset-top)+0.375rem)] text-center text-xs font-semibold text-white print:hidden" role="status">
    <i class="fa-solid fa-wifi mr-1.5"></i>No internet. Your order will be sent automatically when you are back online.
  </div>
}

@if (pwa.updateReady()) {
  <div class="fixed inset-x-3 top-[calc(env(safe-area-inset-top)+0.75rem)] z-[70] mx-auto flex max-w-md items-center gap-3 rounded-2xl bg-forest-900 px-4 py-3 text-sm text-white shadow-2xl ring-1 ring-white/10 print:hidden" role="status">
    <i class="fa-solid fa-arrow-rotate-right text-marigold-400"></i>
    <span class="flex-1">A new version is ready.</span>
    <button type="button" (click)="pwa.applyUpdate()" class="h-9 rounded-full bg-marigold-400 px-4 text-sm font-bold text-forest-950">Update</button>
  </div>
}

@if (showInstall()) {
  <div class="fixed inset-x-3 bottom-[calc(5.25rem+env(safe-area-inset-bottom))] z-[45] rounded-2xl bg-white p-3.5 shadow-[0_16px_40px_-12px_rgba(7,38,34,.45)] ring-1 ring-line md:hidden print:hidden" role="dialog" aria-label="Install the app">
    <div class="flex items-center gap-3">
      <img src="icons/icon-192.png" alt="" class="h-12 w-12 rounded-2xl" width="48" height="48" />
      <div class="min-w-0 flex-1">
        <p class="font-display text-[15px] font-extrabold leading-tight">Add to your home screen</p>
        <p class="text-xs text-muted">Order faster next time, like a real app.</p>
      </div>
      <button type="button" (click)="install()" class="h-10 shrink-0 rounded-full bg-forest-900 px-4 text-sm font-bold text-white">{{ pwa.hasNativePrompt() ? 'Install' : 'How?' }}</button>
      <button type="button" (click)="pwa.dismissInstall()" class="grid h-8 w-8 shrink-0 place-items-center rounded-full text-muted hover:bg-paper" aria-label="Not now"><i class="fa-solid fa-xmark"></i></button>
    </div>
    @if (iosHelp()) {
      <p class="mt-3 rounded-xl bg-paper px-3 py-2.5 text-[13px] leading-snug text-forest-900">
        Tap <i class="fa-solid fa-arrow-up-from-bracket mx-0.5"></i> <b>Share</b> in Safari, then <b>Add to Home Screen</b>.
      </p>
    }
  </div>
}
` }]
  }], () => [], null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(PwaBanner, { className: "PwaBanner", filePath: "src/app/features/shared/components/pwa-banner/pwa-banner.ts", lineNumber: 12 });
})();

// src/app/app.ts
var App = class _App {
  // Install / update events app khulte hi pakadne ke liye service yahin bana do
  pwa = inject(PwaService);
  static \u0275fac = function App_Factory(__ngFactoryType__) {
    return new (__ngFactoryType__ || _App)();
  };
  static \u0275cmp = /* @__PURE__ */ \u0275\u0275defineComponent({ type: _App, selectors: [["app-root"]], decls: 2, vars: 0, template: function App_Template(rf, ctx) {
    if (rf & 1) {
      \u0275\u0275element(0, "router-outlet")(1, "app-pwa-banner");
    }
  }, dependencies: [RouterOutlet, PwaBanner], encapsulation: 2 });
};
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && setClassMetadata(App, [{
    type: Component,
    args: [{ selector: "app-root", imports: [RouterOutlet, PwaBanner], template: "<router-outlet />\n<app-pwa-banner />\n" }]
  }], null, null);
})();
(() => {
  (typeof ngDevMode === "undefined" || ngDevMode) && \u0275setClassDebugInfo(App, { className: "App", filePath: "src/app/app.ts", lineNumber: 12 });
})();

// src/main.ts
bootstrapApplication(App, appConfig).catch((err) => console.error(err));
//# sourceMappingURL=main.js.map
