class Message {
    constructor(text) {
      this.text = text;
    }
  
    getText() {
      return this.text;
    }
  }
  
  class MessageDecorator extends Message {
    constructor(message) {
      super();
      this.message = message;
    }
  
    getText() {
      return this.message.getText();
    }
  }
  
  class UpperCaseDecorator extends MessageDecorator {
    getText() {
      return this.message.getText().toUpperCase();
    }
  }
  
  class CensorshipDecorator extends MessageDecorator {
    getText() {
      let text = this.message.getText();
      const censoredWords = ["horrível", "péssimo", "terrível"];
      censoredWords.forEach(word => {
        text = text.replace(new RegExp(word, "gi"), "***");
      });
      return text;
    }
  }
  
  class PositiveFooterDecorator extends MessageDecorator {
    getText() {
      return `${this.message.getText()}`;
    }
  }
  
  const msg = new Message("hoje o dia está horrível");
  
  const censored = new CensorshipDecorator(msg);
  const upper = new UpperCaseDecorator(censored);
  const finalMsg = new PositiveFooterDecorator(upper);
  
  console.log(finalMsg.getText());
  