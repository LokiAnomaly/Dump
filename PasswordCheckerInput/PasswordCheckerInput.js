
import PasswordInput from"../PasswordInput/PasswordInput.js";import{assign}from"../../utils/general.js";import{h,importStyle}from"../../utils/dom.js";import{collapseTransition}from"../../utils/transition.js";import{registerComponent}from"../WebComponent.js";import{getPasswordState,BAD_PASSWORD,GOOD_PASSWORD,MEDIUM_PASSWORD,NONE_PASSWORD,STRONG_PASSWORD}from"../../utils/password-checker.js";const style=importStyle("./password-checker-input.css",import.meta.url);const maxTintLines={[NONE_PASSWORD]:0,[BAD_PASSWORD]:1,[MEDIUM_PASSWORD]:2,[GOOD_PASSWORD]:3,[STRONG_PASSWORD]:4};const passwordStateMessages={[NONE_PASSWORD]:"{?3203:74?}",[BAD_PASSWORD]:"{?3203:542?}",[MEDIUM_PASSWORD]:"{?3203:667?}",[GOOD_PASSWORD]:"{?3203:460?}",[STRONG_PASSWORD]:"{?3203:597?}",};const passwordStateColor={[NONE_PASSWORD]:null,[BAD_PASSWORD]:"red",[MEDIUM_PASSWORD]:"yellow",[GOOD_PASSWORD]:"green",[STRONG_PASSWORD]:"green-dark"};export default class PasswordCheckerInput extends PasswordInput{static get properties(){return{id:{type:String,required:true},autocomplete:{type:String,default:"new-password",update(val){if(val){this.$refs.input?.setAttribute("autocomplete",val);}else{this.$refs.input?.removeAttribute("autocomplete");}}},saveReadableState:{type:Boolean,default:true},isWeakPasswordAllowed:{type:Boolean,default:false}};}
get styles(){return[style];}
init(){super.init();this.passwordState=getPasswordState(this.value||"");}
render(){return[this._renderBox(),this._renderPasswordChecker(),this._renderMessages(),this._renderCapsLockMessage()];}
_getRules(){const rules=super._getRules();rules.push("password");return rules;}
_getValidationErrors(){return assign({password:"{?3203:620?}"},super._getValidationErrors());}
_possibleRules(){const rules=super._possibleRules();rules.password=(value)=>this._validatePassword(value);return rules;}
_getPasswordMessages(){return passwordStateMessages[this.passwordState];}
_validatePassword(value){const state=getPasswordState(value);const oldState=this.passwordState;if(state!==oldState){this.passwordState=state;this._updatePasswordChecker(state,oldState);}
const allowedStates=[STRONG_PASSWORD,GOOD_PASSWORD,MEDIUM_PASSWORD];if(this.isWeakPasswordAllowed){allowedStates.push(BAD_PASSWORD);}
if(!this.required){allowedStates.push(NONE_PASSWORD);}
return this.isFocused||allowedStates.includes(state);}
_updatePasswordChecker(state,oldState){const color=passwordStateColor[state];const oldColor=passwordStateColor[oldState];const max=maxTintLines[state];this.$refs.passwordMessage.classList.toggle("password-checker__message--red",color==="red");this.$refs.passwordMessage.textContent=this._getPasswordMessages();this.$refs.passwordLines.forEach((line,idx)=>{oldColor&&line.classList.remove("password-checker__line--"+oldColor);if(idx<max&&color){line.classList.add("password-checker__line--"+color);}});}
_renderPasswordChecker(){const checker=h("div",{class:"password-checker"},[this._renderPasswordBar(),this._renderPasswordMessage()]);this.passwordCheckerTransition=collapseTransition(checker,{name:"collapse-fade-in-out",state:"leave"});return checker;}
_renderPasswordBar(){return h("div",{class:"password-checker__bar"},(this.$refs.passwordLines=[...new Array(4)].map(()=>h("div",{class:"password-checker__line"}))));}
_renderPasswordMessage(){return(this.$refs.passwordMessage=h("div",{class:["password-checker__message","caption"]},this._getPasswordMessages()));}
_onInput(evt){super._onInput(evt);}
_onFocus(evt){super._onFocus(evt);this.touched&&this.validate();this.passwordCheckerTransition.enter();}
_onBlur(evt){super._onBlur(evt);this.touched&&this.validate();this.passwordCheckerTransition.leave();}
onMounted(){super.onMounted();if(this.value){this._updatePasswordChecker(this.passwordState,NONE_PASSWORD);}
this.classList.add("text-input--password-checker");}}
registerComponent("password-checker-input",PasswordCheckerInput);