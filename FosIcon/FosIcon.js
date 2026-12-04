
import WebComponent,{registerComponent}from"../WebComponent.js";import{DEFAULT_LABELS}from"./labels.js";import{importStyle}from"../../utils/dom.js";const style=importStyle("./fos-icon.css",import.meta.url);const POSSIBLE_SIZES={"xs":true,"s":true,"m":true,"l":true,"xl":true,"xxl":true,"3xl":true,"4xl":true,"5xl":true,"6xl":true,"7xl":true,"8xl":true,"9xl":true,"10xl":true,"11xl":true,"12xl":true,"13xl":true,"14xl":true,"15xl":true,};const POSSIBLE_BADGE_POSITIONS={"top-right":true,"bottom-right":true,};export default class FosIcon extends WebComponent{static get properties(){return{name:{type:String,update(value,oldValue){this._updateIcon(value);this._updateAria(oldValue);}},decorative:{type:Boolean,default:false,update(){this._updateAria();}},ariaLabel:{type:String,update(){this._updateAria();}},color:{type:String,update(value){this._updateColor(value);}},size:{type:String,default:"m",update(value,oldValue){this._updateSize("size",value,oldValue);}},area:{type:String,update(value,oldValue){this._updateSize("area",value,oldValue);}},inline:{type:Boolean,default:false,update(value){this._updateInline(value);}},badgePosition:{type:String,update(value,oldValue){this._updateBadgePosition(value,oldValue);this.classList.toggle("fos-icon--badge",!!value);}},strokeColor:{type:String,update(value){this._updateStrokeColor(value);}}};}
get styles(){return[style];}
render(){return this.name;}
onMounted(){if(this.color){this._updateColor(this.color);}
this._updateSize("size",this.size);this._updateSize("area",this.area);this._updateInline(this.inline);this._updateBadgePosition(this.badgePosition);this.classList.toggle("fos-icon--badge",!!this.badgePosition);this.setAttribute("role","img");this._updateAria();if(this.strokeColor){this._updateStrokeColor(this.strokeColor);}}
_updateIcon(value){const textNode=[...this.childNodes].find(node=>node.nodeType===Node.TEXT_NODE);if(textNode){textNode.replaceWith(document.createTextNode(value));}}
_updateSize(type,value,oldValue){if(oldValue){this.classList.remove(`fos-icon--${type}-${oldValue}`);}
if(value&&POSSIBLE_SIZES[value]){this.classList.add(`fos-icon--${type}-${value}`);}}
_updateInline(value){this.classList.toggle("fos-icon--inline",!!value);}
_updateBadgePosition(value,oldValue){if(oldValue){this.classList.remove(`fos-icon--badge-${oldValue}`);}
if(value&&POSSIBLE_BADGE_POSITIONS[value]){this.classList.add(`fos-icon--badge-${value}`);}}
_updateColor(value){this.style.color=`var(--${value})`;}
_updateStrokeColor(value){if(value){const color=`var(--${value})`;const shadowOffset="0.075em";this.style.textShadow=`
                -${shadowOffset} -${shadowOffset} ${color},
                 0               -${shadowOffset} ${color},
                 ${shadowOffset} -${shadowOffset} ${color},
                 ${shadowOffset}  0               ${color},
                 ${shadowOffset}  ${shadowOffset} ${color},
                 0                ${shadowOffset} ${color},
                -${shadowOffset}  ${shadowOffset} ${color},
                -${shadowOffset}  0               ${color}
            `;this.style.backgroundImage=`radial-gradient(circle at center, ${color}, ${color} 40%, rgba(0,0,0,0) 40%)`;}else{this.style.textShadow="none";this.style.backgroundImage="none";}}
_updateAria(oldName){this.setAttribute("aria-hidden",!!this.decorative);if(!this.ariaLabel||(oldName&&this.ariaLabel===DEFAULT_LABELS[oldName])){if(DEFAULT_LABELS[this.name]){this.setAttribute("aria-label",DEFAULT_LABELS[this.name]);}else{this.setAttribute("aria-hidden",true);}}}}
registerComponent("fos-icon",FosIcon);