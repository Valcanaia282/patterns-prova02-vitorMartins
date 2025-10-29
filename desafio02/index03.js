class WorkItem {
    showDetails(indent = 0) {}
  }
  
  class Task extends WorkItem {
    constructor(name) {
      super();
      this.name = name;
    }
  
    showDetails(indent = 0) {
      console.log(`${' '.repeat(indent)}- Tarefa: ${this.name}`);
    }
  }
  
  class Project extends WorkItem {
    constructor(name) {
      super();
      this.name = name;
      this.items = [];
    }
  
    add(item) {
      this.items.push(item);
    }
  
    remove(item) {
      this.items = this.items.filter(i => i !== item);
    }
  
    showDetails(indent = 0) {
      console.log(`${' '.repeat(indent)}+ Projeto: ${this.name}`);
      this.items.forEach(item => item.showDetails(indent + 2));
    }
  }
   
  const t1 = new Task("Escrever documentação");
  const t2 = new Task("Fazer testes");
  const t3 = new Task("Configurar CI/CD");
  
  const subProject = new Project("Frontend");
  subProject.add(new Task("Criar componentes"));
  subProject.add(new Task("Integrar API"));
  
  const mainProject = new Project("Lançamento v1.0");
  mainProject.add(t1);
  mainProject.add(t2);
  mainProject.add(t3);
  mainProject.add(subProject);
  
  mainProject.showDetails();
  