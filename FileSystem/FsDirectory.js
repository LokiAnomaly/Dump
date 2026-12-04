
import WebComponent,{registerComponent}from"../WebComponent.js";import LoadingCircle from"../LoadingCircle/LoadingCircle.js";import CollapsibleSection from"../CollapsibleSection/CollapsibleSection.js";import RadioButton from"../RadioButton/RadioButton.js";import{h,importStyle}from"../../utils/dom.js";import{basename,depth}from"../../utils/path.js";const style=importStyle("./fs-directory.css",import.meta.url);export default class FsDirectory extends WebComponent{static get properties(){return{visibleName:{type:String,default:null,update(value){this.$refs.labelText.textContent=value;}},path:{type:String,required:true,update(value){this.$refs.input.setAttribute("value",value);this.$refs.input.checked=value===this.value;this.showContent=false;this._isLoaded=false;this.loadContent();}},storageType:{type:String,default:"INTERNAL",update(){this.$refs.icon.setAttribute("src",this._getIconSource());}},name:{type:String,required:true,update(value){this.$refs.input.setAttribute("name",value);}},showContent:{type:Boolean,default:false,update(value){if(this.hasContent){if(this.$refs.toggle){this.$refs.toggle.classList.toggle("fs-directory__toggle--selected",value);}
if(this.$refs.content){this.$refs.content.value=value;}
if(this.$refs.children&&value){this.$refs.children.forEach(child=>child.loadContent());}}}},fetchContent:{type:Function,required:true,attribute:false,update(){this.showContent=false;this._isLoaded=false;this.loadContent();}},value:{type:String,update(value){if(value===this.path){if(!this.$refs.radio.checked){this.$refs.radio.checked=true;}}else{if(this.$refs.radio.checked){this.$refs.radio.checked=false;}
this.$refs.children?.forEach(child=>{child.value=value;});}}}};}
get styles(){return[style];}
init(){this._isLoaded=false;}
render(){this.append(this._renderContainer());if(this.hasContent){this._renderCollapsibleSection();this._renderChildren();}}
_renderContainer(){return(this.$refs.container=h("div",{class:"fs-directory__container"},[this._renderPrefix(),this._renderIcon(),this._renderRadio()]));}
_renderPrefix(){const prefix=(this.$refs.prefix=h("div",{class:"fs-directory__prefix"}));if(this.isLoaded){if(this.hasContent){prefix.append(this._renderToggle());}}else{prefix.append(h(LoadingCircle,{size:1.5}));}
return prefix;}
_getIconSource(){let src="/assets/icons/ic_dir.svg";if(depth(this.path)===1&&this.storageType!=="INTERNAL"){if(this.storageType==="USB"){src="/assets/icons/ic_dir_usb.svg";}else if(this.storageType==="WEBDAV"){src="/assets/icons/ic_dir_online.svg";}}
return src;}
_renderIcon(){return(this.$refs.icon=h("img",{src:this._getIconSource(),class:"fs-directory__icon"}));}
_renderRadio(){return(this.$refs.radio=h(RadioButton,{class:"fs-directory__radio",name:this.name,value:this.path,checked:this.value&&this.value===this.path,label:this.visibleName||basename(this.path),noWatch:true,onChange:(evt)=>{evt.stopPropagation();this.$props.value=this.path;this.dispatchEvent(new Event("change",{bubbles:true,cancelable:true}));}}));}
_renderToggle(){const link=this.$refs.toggle=h("a",{class:"fs-directory__toggle"});link.addEventListener("click",()=>{this.showContent=!this.showContent;});return link;}
_renderCollapsibleSection(){const content=this.$refs.content=h(CollapsibleSection);content.classList.add("fs-directory__sub-directories");this.append(content);}
_renderChildren(){this.$refs.content.append(...(this.$refs.children=this.$content.map(sub=>{return h(FsDirectory,{...sub,name:this.name,value:this.value,fetchContent:this.fetchContent});})));}
get isLoaded(){return this._isLoaded;}
get hasContent(){return!!this.$content;}
loadContent(){if(!this.isLoaded&&this.fetchContent){Promise.resolve(this.fetchContent(this.path)).then(content=>{this._isLoaded=true;const prefix=this.$refs.prefix;while(prefix.firstChild){prefix.firstChild.remove();}
if(content&&Array.isArray(content)&&content.length>0){this.$content=content;this._updateChildren();prefix.append(this._renderToggle());}});}}
_updateChildren(){this.$refs.children?.forEach(child=>{this.$refs.content.removeChild(child);});this.$refs.children=null;if(!this.$refs.content){this._renderCollapsibleSection();}
this._renderChildren();}}
registerComponent("fs-directory",FsDirectory);