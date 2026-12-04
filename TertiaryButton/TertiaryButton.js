
import PrimaryButton from"../PrimaryButton/PrimaryButton.js";import{importStyle}from"../../utils/dom.js";import{registerComponent}from"../WebComponent.js";const style=importStyle("./tertiary-button.css",import.meta.url);export default class TertiaryButton extends PrimaryButton{static get properties(){return{};}
get styles(){return[style];}
get type(){return"tertiary-button";}}
registerComponent("tertiary-button",TertiaryButton,"button");