
import PrimaryButton from"../PrimaryButton/PrimaryButton.js";import{importStyle}from"../../utils/dom.js";import{registerComponent}from"../WebComponent.js";const style=importStyle("./secondary-button.css",import.meta.url);export default class SecondaryButton extends PrimaryButton{static get properties(){return{};}
get styles(){return[style];}
get type(){return"secondary-button";}}
registerComponent("secondary-button",SecondaryButton,"button");