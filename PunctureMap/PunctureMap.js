
import WebComponent,{registerComponent}from"../WebComponent.js";import{h,importStyle}from"../../utils/dom.js";import Popover from"../Popover/Popover.js";import help from"../../js/help.js";import{sprintf}from"../../utils/string.js";const style=importStyle("./puncture-map.css",import.meta.url);export default class PunctureMap extends WebComponent{static get properties(){return{channelWidth:{type:Number,default:80,update(value){this._updateMap(this.values,value);this.$refs.channelWidth?.firstChild?.replaceWith(this._getChannelText(value));}},values:{type:Array,default:[0],update(values){this._updateMap(values,this.channelWidth);}},colorChannelOn:{type:String,default:"green-100"},colorChannelOff:{type:String,default:"charcoal-gray-tints-20-tint"},showHint:{type:Boolean,default:true,update(value,oldValue){if(oldValue===true&&value===false){this.classList.toggle("puncture-map--show-hint",!!value);this.$refs.hint.replaceChildren();}
if(oldValue===false&&value===true){this.$refs.hint.replaceChildren(this._createPopoverTrigger(value),this._createPopover(value));}}}};}
get styles(){return[style];}
render(){let content=[this.$refs.map=this._renderMap(),this.$refs.hint=this._renderHint(),this.$refs.channelWidth=this._renderChannelWidth(),this._renderLegend()];return content;}
_renderMap(){return h("div",{class:"puncture-map__map"},this._createSegments(this.values,this.channelWidth));}
_createSegments(values,channelWidth){let segments=[];for(let i=0;i<channelWidth/20;i++){if(values[i]===1){segments.push(h("div",{class:"puncture-map__segment "+this.colorChannelOff}));}else{segments.push(h("div",{class:"puncture-map__segment "+this.colorChannelOn}));}}
return segments;}
_updateMap(values,channelWidth){this.$refs.map.replaceChildren(...this._createSegments(values,channelWidth));}
_renderHint(){return h("div",{class:"puncture-map__hint"},this._createPopoverTrigger(this.showHint),this._createPopover(this.showHint));}
_createPopover(showHint){if(!showHint){return null;}else{return h(Popover,{title:"{?998:749?}",content:"{?998:438?}",ctaButton:{content:"{?998:472?}",afterIcon:"link_external",action:"openhelp"},trigger:"uiPuncturingHint",onOpenhelp:()=>{window.open(help.href("hilfe_wlan_puncturing"),"_blank")}},);}}
_createPopoverTrigger(showHint){this.classList.toggle("puncture-map--show-hint",!!showHint);if(!showHint){return null;}else{return Popover.createDefaultTrigger({id:"uiPuncturingHint"});}}
_renderChannelWidth(){return h("div",{class:"puncture-map__channel-label"},this._getChannelText(this.channelWidth));}
_getChannelText(channelWidth){return sprintf("{?998:943?}",channelWidth);}
_renderLegend(){return h("div",{class:"puncture-map__legend"},[h("div",{class:"puncture-map__legend-on"},[h("div",{class:this.colorChannelOn}),h("span",{},"{?998:855?}")]),h("div",{class:"puncture-map__legend-off"},[h("div",{class:this.colorChannelOff}),h("span",{},"{?998:7?}")])]);}}
registerComponent("puncture-map",PunctureMap);