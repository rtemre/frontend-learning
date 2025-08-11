class MyButton extends HTMLElement {
  constructor() {
    super();
  }
}

customElements.define("my-button", MyButton);

const template = document.createElement("template");
template.innerHTML = `<div>
        <button id="decrease">Decrement</button>
        <span id="counter">0</span>
        <button id="increase">Increment</button>
      </div>`;

class Counter extends HTMLElement {
  constructor() {
    super();
    this.count = 0;
    this.appendChild(template.content.cloneNode(true));
    // Bind methods to ensure 'this' refers to the component instance
    this.handleInClick = this.handleInClick.bind(this);
    this.handleDeClick = this.handleDeClick.bind(this);
  }

  handleInClick() {
    // console.log(this); //  <button id="increase">Increment</button>
    this.count = this.count + 1;
    this.updateUI();
  }

  handleDeClick() {
    this.count = this.count - 1;
    this.updateUI();
  }

  updateUI() {
    this.querySelector("#counter").innerText = this.count;
  }

  connectedCallback() {
    this.querySelector("#increase").addEventListener(
      "click",
      this.handleInClick
    );
    this.querySelector("#decrease").addEventListener(
      "click",
      this.handleDeClick
    );
    this.updateUI();
  }
}

customElements.define("my-counter", Counter);
