
import{assign,isFunction,isBoolean,isArray,compare,hasOwn,nextTick,}from"../utils/general.js";import{hyphenate}from"../utils/string.js";import{addElementAttributes,addElementChildren,h}from"../utils/dom.js";const FINALIZED="_finalized";const INITIALIZED="_initialized";const RENDERED="_rendered";const MOUNTED="_mounted";const UNMOUNTED="_unmounted";const PENDING="_pending";function toAttribute(value,type){if(value==null){return null;}
if((type===Object&&typeof value==="object")||(type===Array&&isArray(value))){return JSON.stringify(value);}else if(type===Number&&typeof value==="number"){return value.toString();}
return String(value);}
function fromAttribute(value,type){if(type===Boolean){return value!==null&&!["false","off","no","0"].includes(value.toLocaleLowerCase());}else{if(value==null){return null;}
if(type===Object||type===Array){try{return JSON.parse(value);}catch(e){return null;}}
return type?type(value):String(value);}}
const defaultPropertyDeclaration={attribute:true,type:String,toAttribute,fromAttribute};function attributeNameForProperty(name,options){if(!hasOwn(options,"attribute")||(isBoolean(options.attribute)&&options.attribute)){return hyphenate(name);}
return options.attribute||null;}
export function customFactory(element=HTMLElement){class WebComponent extends element{constructor(props){super();this.setup(props);}
static get properties(){}
static get observedAttributes(){this.finalize();const attributes=[];this._wcProperties?.forEach((opt,prop)=>{const attrName=attributeNameForProperty(prop,opt);if(attrName){this._attributeToPropertyMap.set(attrName,prop);attributes.push(attrName);}});return attributes;}
get isRendered(){return!!this[RENDERED];}
get isPending(){return!!this[PENDING];}
get isMounted(){return!!this[MOUNTED];}
get isUnmounted(){return!!this[UNMOUNTED];}
static _getPropertyDescriptor(prop,options){return{get(){if(options.get){return options.get.call(this);}
return this.$props[prop];},set(val){const oldValue=this[prop];const isEqual=compare(oldValue,val);if(options.set){options.set.call(this,val,oldValue);if(!isEqual){this._propertyToAttribute(prop,val,options);}}else if(!isEqual){this.$props[prop]=val;if(options.update&&isFunction(options.update)&&this.isRendered){options.update.call(this,val,oldValue);}
this._propertyToAttribute(prop,val,options);}},configurable:true,enumerable:true};}
static _ensureWcProperties(){if(!this.hasOwnProperty("_wcProperties")){this._wcProperties=new Map();Object.getPrototypeOf(this)?._wcProperties?.forEach((val,key)=>this._wcProperties.set(key,val));}}
static finalize(){const superCtor=Object.getPrototypeOf(this);if(!superCtor.hasOwnProperty(FINALIZED)){superCtor.finalize();}
this[FINALIZED]=true;this._ensureWcProperties();this._attributeToPropertyMap=new Map();if(this.hasOwnProperty("properties")){Object.entries(this.properties).forEach(([key,value])=>{this.createProperty(key,value);});}}
static createProperty(name,options={}){this._ensureWcProperties();const propOptions=assign({},this._wcProperties.get(name)||defaultPropertyDeclaration,options);this._wcProperties.set(name,propOptions);if(!this.prototype.hasOwnProperty(name)){const descriptor=this._getPropertyDescriptor(name,propOptions);if(descriptor){Object.defineProperty(this.prototype,name,descriptor);}}}
static getPropertyOptions(prop){return this._wcProperties?.get(prop);}
setup(props){this.$attrs={};this.$props={};this.$refs={};if(props!==undefined||this.hasAttributes()){this._initialize(props);}
this[UNMOUNTED]=true;}
_attributeToProperty(attr,value){const ctor=this.constructor;const propName=ctor._attributeToPropertyMap.get(attr);if(propName){const options=ctor.getPropertyOptions(propName);const convertedValue=options.fromAttribute.call(this,value,options.type);const oldValue=this[propName];if(options.set){options.set.call(this,convertedValue,oldValue);}else if(!compare(oldValue,convertedValue)){this.$props[propName]=convertedValue;if(options.update&&typeof options.update==="function"&&this.isRendered){options.update.call(this,convertedValue,oldValue);}}}}
_propertyToAttribute(name,value,options){const attrName=attributeNameForProperty(name,options);if(attrName){const attrValue=options.toAttribute.call(this,value,options.type);if(this.isRendered||this.isPending){if(attrValue==null||value===false){this.removeAttribute(attrName);}else{this.setAttribute(attrName,attrValue);}}else{this.$attrs[attrName]=attrValue;}}}
_initialize(initProps){const ctor=this.constructor;const addAttribute=(name,value,opt)=>{if(name){this.$attrs[name]=opt.toAttribute.call(this,value,opt.type);}};ctor._wcProperties.forEach((opt,prop)=>{const attrName=attributeNameForProperty(prop,opt);if(initProps&&initProps.hasOwnProperty(prop)){this.$props[prop]=initProps[prop];addAttribute(attrName,this.$props[prop],opt);}else if(attrName&&this.hasAttribute(attrName)){this.$props[prop]=opt.fromAttribute.call(this,this.getAttribute(attrName),opt.type);}else{if(opt.required){if(!initProps&&!opt.attribute){window.jsl?.log(`the '${prop}' property for the '${ctor.name}' component is required and should be added after render`);}else{console.error(`The '${ctor.name}' component requires the '${prop}' property`);}}
if(opt.hasOwnProperty("default")){this.$props[prop]=isFunction(opt.default)&&opt.type!==Function?opt.default():opt.default;addAttribute(attrName,this.$props[prop],opt);}}});this.$attrs.class=initProps?.class;this.$attrs.style=initProps?.style;if(!this[INITIALIZED]){this.init?.(this.$props);this[INITIALIZED]=true;}}
attributeChangedCallback(name,oldValue,newValue){if(oldValue!==newValue){this._attributeToProperty(name,newValue);}}
async connectedCallback(){if(!this[INITIALIZED]){this._initialize();}
if(!this.isRendered&&!this.isPending){this[PENDING]=true;if(this.$attrs){addElementAttributes(this,this.$attrs);delete this.$attrs;}
const root=this.useShadowDom?this.attachShadow(this.useShadowDom):this;if(this.styles){await Promise.allSettled(this.styles).then(styles=>{const shadowStyles=[];styles.forEach(style=>{if(style.status==="fulfilled"&&style.value){shadowStyles.push(new Promise((resolve)=>{const s=h("style",null,`@import "${style.value}";`);const isLoaded=()=>{try{s.sheet?.cssRules?.[0]?.styleSheet?.cssRules?resolve():nextTick(isLoaded);}catch(err){resolve();}};root.append(s);isLoaded();}));}});if(shadowStyles.length>0){return Promise.all(shadowStyles);}});}
if(this.render){addElementChildren(root,this.render());}
this[PENDING]=false;this[RENDERED]=true;}
this[UNMOUNTED]=false;this[MOUNTED]=true;this.isRendered&&this.onMounted?.();}
disconnectedCallback(){this[MOUNTED]=false;this[UNMOUNTED]=true;this.onUnmounted?.();}
adoptedCallback(){this.onUpdate?.();}}
WebComponent[FINALIZED]=true;return WebComponent;}
export const buildInComponents=new Map();export const registeredComponents=new Set();export function registerComponent(tag,component,extend){registeredComponents.add(component);if(extend){buildInComponents.set(component,{tag:extend,options:{is:tag}});}
customElements.define(tag,component,extend?{extends:extend}:null);}
const WebComponent=customFactory(HTMLElement);export default WebComponent;