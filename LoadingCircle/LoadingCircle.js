
import WebComponent,{registerComponent}from"../WebComponent.js";import{h,importStyle}from"../../utils/dom.js";const style=importStyle("./loading-circle.css",import.meta.url);export default class LoadingCircle extends WebComponent{static get properties(){return{color:{type:String,default:"#268edf",update(value){this.$refs.circle?.setAttribute("stroke",value);}},size:{type:Number,default:4,update(){this._setSize();}}};}
get styles(){return[style];}
render(){return this._renderSvg();}
onMounted(){this._setSize();}
_setSize(){const size=this.size+"rem";this.style.width=size;this.style.height=size;this.$refs.svg.style.width=size;this.$refs.svg.style.height=size;this.$refs.circle.setAttribute("stroke-width",(Math.floor(40/this.size)/10)+1);}
_renderSvg(){return(this.$refs.svg=h("svg",{"viewBox":"25 25 50 50","class":"loading-circle__svg","role":"img","aria-label":"{?282:953?}",},this._renderCircle()));}
_renderCircle(){return(this.$refs.circle=h("circle",{class:"loading-circle__circle",stroke:this.color,r:20,cx:50,cy:50,fill:"none"}));}}
registerComponent("loading-circle",LoadingCircle);