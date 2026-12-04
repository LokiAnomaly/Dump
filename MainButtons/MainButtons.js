
import WebComponent,{registerComponent}from"../WebComponent.js";import PrimaryButton from"../PrimaryButton/PrimaryButton.js";import SecondaryButton from"../SecondaryButton/SecondaryButton.js";import{h,importStyle}from"../../utils/dom.js";const style=importStyle("./main-buttons.css",import.meta.url);export default class MainButtons extends WebComponent{static get properties(){return{visible:{type:Boolean,default:false,update(value,oldValue){if(value&&!oldValue){this.show();}else if(!value&&oldValue){this.hide();}}}};}
get styles(){return[style];}
render(){return[this._createButton(SecondaryButton,{id:"uiMainReject",},"{?3758:565?}","reject"),this._createButton(PrimaryButton,{id:"uiMainApply",},"{?3758:578?}","apply"),];}
_createButton(ButtonComponent,options,content,type){options.disabled=true;options.onClick=()=>{this.dispatchEvent(new CustomEvent(type));};return h("div",{class:"main-buttons__button-wrapper"},(this.$refs[type]=h(ButtonComponent,options,content)));}
show(){if(this.isRendered){this.classList.add("main-buttons--visible");this.$props.visible=true;this.dispatchEvent(new CustomEvent("displayed"));}else{this.setAttribute("visible","");}}
hide(){if(this.isRendered){this.classList.remove("main-buttons--visible");this.$props.visible=false;this.dispatchEvent(new CustomEvent("hidden"));}else{this.removeAttribute("visible");}}
activateApply(){if(this.$refs.apply){this.$refs.apply.disabled=false;}}
activateReject(){if(this.$refs.reject){this.$refs.reject.disabled=false;}}
deactivateApply(){if(this.$refs.apply){this.$refs.apply.disabled=true;}}
deactivateReject(){if(this.$refs.reject){this.$refs.reject.disabled=true;}}}
registerComponent("main-buttons",MainButtons);