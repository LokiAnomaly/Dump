
import FosIcon from"../FosIcon/FosIcon.js";import LoadingCircle from"../LoadingCircle/LoadingCircle.js";import{customFactory,registerComponent}from"../WebComponent.js";import{h,importStyle}from"../../utils/dom.js";const style=importStyle("./primary-button.css",import.meta.url);const ButtonComponent=customFactory(HTMLButtonElement);export default class PrimaryButton extends ButtonComponent{static get properties(){return{beforeIcon:{type:String,update(value){this._updateIcon("beforeIcon",value);}},icon:{type:String,update(value){this.classList.toggle(this.type+"--icon",!!value);this._updateIcon("icon",value);}},afterIcon:{type:String,update(value){if(!this.progress){this._updateIcon("afterIcon",value);}}},iconColor:{type:String,default:"#1577cf",update(value){if(this.$refs.beforeIcon){this.$refs.beforeIcon.color=value;}
if(this.$refs.icon){this.$refs.icon.color=value;}
if(this.$refs.afterIcon){this.$refs.afterIcon.color=value;}}},maxWidth:{type:Number,update(value){this.style.maxWidth=value?value+"rem":null;}},progress:{type:Boolean,update(value){if(value){if(!this.$refs.loading){this.$refs.afterIcon?.remove();this._renderLoadingCircle();}}else{this.$refs.loading?.remove();if(this.afterIcon){this._updateIcon("afterIcon",this.afterIcon);}}}}};}
get styles(){return[style];}
get type(){return"primary-button";}
onMounted(){this.classList.add(this.type);this.classList.toggle(this.type+"--icon",!!this.icon);}
render(){if(this.beforeIcon){this._renderBeforeIcon();}
if(this.icon){this._renderIcon();}
if(this.progress){this._renderLoadingCircle();}else if(this.afterIcon){this._renderAfterIcon();}}
_renderBeforeIcon(){this.prepend(this.$refs.beforeIcon=h(FosIcon,{name:this.beforeIcon,color:this.iconColor,class:this.type+"__before-icon"}));}
_renderAfterIcon(){this.append(this.$refs.afterIcon=h(FosIcon,{name:this.afterIcon,color:this.iconColor,class:this.type+"__after-icon"}));}
_renderIcon(){this.append(this.$refs.icon=h(FosIcon,{name:this.icon,color:this.iconColor}));}
_updateIcon(type,value){if(this.$refs[type]){if(!value){this.removeChild(this.$refs[type]);this.$refs[type]=null;}else{this.$refs[type].name=value;}}else{this[`_render${type[0].toUpperCase()}${type.slice(1)}`]();}}
_renderLoadingCircle(){this.append(this.$refs.loading=h(LoadingCircle,{size:1}));}}
registerComponent("primary-button",PrimaryButton,"button");