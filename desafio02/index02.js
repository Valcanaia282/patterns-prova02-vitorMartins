class Device {
    turnOn() {}
    turnOff() {}
  }
  
  class TV extends Device {
    turnOn() {
      console.log("TV ligada.");
    }
    turnOff() {
      console.log("TV desligada.");
    }
  }
  
  class Radio extends Device {
    turnOn() {
      console.log("Rádio ligado.");
    }
    turnOff() {
      console.log("Rádio desligado.");
    }
  }
  
  class RemoteControl {
    constructor(device) {
      this.device = device;
    }
  
    pressPowerButton(on) {
      if (on) this.device.turnOn();
      else this.device.turnOff();
    }
  }
  
  class AdvancedRemoteControl extends RemoteControl {
    mute() {
      console.log("Dispositivo silenciado.");
    }
  }
  
  const tv = new TV();
  const radio = new Radio();
  
  const remoteTV = new RemoteControl(tv);
  const remoteRadio = new AdvancedRemoteControl(radio);
  
  remoteTV.pressPowerButton(true);
  remoteTV.pressPowerButton(false);
  
  remoteRadio.pressPowerButton(true);
  remoteRadio.mute();
  remoteRadio.pressPowerButton(false);