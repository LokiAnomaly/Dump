
import SeparatedInput from"../SeparatedInput/SeparatedInput.js";import{registerComponent}from"../WebComponent.js";import{importStyle}from"../../utils/dom.js";const style=importStyle("./ipv6-input.css",import.meta.url);export default class Ipv6Input extends SeparatedInput{static get properties(){return{};}
get styles(){return[style];}
get separator(){return":";}
_parseValue(val){const idx=val.indexOf("::");if(idx>=0){const parts=new Array(8).fill("");val.slice(0,idx).split(this.separator).forEach((p,i)=>(parts[i]=p));val.slice(idx+2).split(this.separator).forEach((p,i)=>(parts[7-i]=p));return parts;}
return this._splitValue(val);}
_formatValue(values){const merge=(v)=>v.map(p=>p||"0").join(this.separator);let maxEmpty=0;let start;let maxStart;for(let idx=0;idx<=8;idx++){if(idx<8&&!values[idx]){start??=idx;}else if(start!=null){if(idx-start>maxEmpty){maxEmpty=idx-start;maxStart=start;start=null;}}}
if(maxEmpty>0){return merge(values.slice(0,maxStart))+"::"+merge(values.slice(maxStart+maxEmpty));}
return merge(values);}
_inputOptions(){return new Array(8).fill().map(()=>({maxlength:4,pattern:"[a-fA-F0-9]*"}));}
_isSupportedChar(char){return/^[a-fA-F0-9]$/.test(char);}
_computePastedValue(pasteValue,pasteInput){const inputs=this.$refs.inputs;let input=pasteInput;let addrItems=pasteValue.split("/")[0].split(this.separator);let inputIdx=inputs.indexOf(pasteInput);let values=addrItems;if(addrItems.length<8||addrItems.some(item=>item==="")){const reverted=[...addrItems].reverse();const idx=reverted.findIndex(item=>item==="");if(idx!==-1){const firstPart=reverted.slice(0,idx);const secondPart=reverted.slice(idx);const newItems=Array(8-addrItems.length).fill("");addrItems=[...firstPart,...newItems,...secondPart].reverse();values=addrItems.map(item=>item===""?"0":item);inputIdx=0;input=inputs[0];}else if(values.length===1){values[0]=values[0].slice(0,4);}}
let part=0;while(input&&values[part]){input.value=values[part++];input=inputs[++inputIdx];}}
onMounted(){super.onMounted();this.classList.add("text-input--ipv6");}}
registerComponent("ipv6-input",Ipv6Input);