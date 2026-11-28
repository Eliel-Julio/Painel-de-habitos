const CHAVE = "habits";

const estadoInicial = {
  versao: 1,
  preferencias: { tema: "claro", idioma: "pt-BR" },
  user : { nome: null, idade: NaN },
  Habits: [] // "tabela"
};

class habits{
  constructor(nome, descricao, sequencia=0) {
    this.id = crypto.randomUUID();
    this.nome = nome;
    this.descricao = descricao;
    this.sequencia = parseInt(sequencia);
    this.createdAt = new Date();
  }
  incrementar() {
    this.sequencia += 1;
  }
  zerar() {
    this.sequencia = 0;
  }
  
  static from(obj) {
    try {
      if (obj instanceof habits) {
        return obj;
      }
      const h = new habits(obj.nome, obj.descricao, obj.sequencia);
      h.id = obj.id;               // preserva o id e a data originais
      h.createdAt = obj.createdAt;
      return h;
    } catch (error) {
      console.error("Erro ao criar hábito a partir do objeto:", error);
      console.error("Objeto fornecido:", obj);
      return null;
    }
  }
}

const Store = {
  carregar() {
    try {
      const bruto = localStorage.getItem(CHAVE);
      if (!bruto) return structuredClone(estadoInicial);
      return this.migrar(JSON.parse(bruto));
    } catch (e) {
      console.error("Dados corrompidos ou localStorage indisponível", e);
      return structuredClone(estadoInicial);
    }
  },

  salvar(estado) {
    try {
      localStorage.setItem(CHAVE, JSON.stringify(estado));
      return true;
    } catch (e) {
      // QuotaExceededError (cheio) ou modo privado bloqueando
      console.error("Falha ao salvar", e);
      return false;
    }
  },

  migrar(estado) {
    // Quando mudar a estrutura no futuro, converta aqui
    if (estado.versao === 1) {
      // estado = { ...estado, novoCampo: [], versao: 2 };
    }
    return estado;
  }
};

class App{
  constructor() {
    let estado = Store.carregar();
    this.versao = estado.versao;
    this.preferencias = estado.preferencias;
    this.user = estado.user;
    
    this.habits = estado.habits.map(h => habits.from(h)).filter(h => h !== null);
  }
  newHabit(nome, descricao, sequencia=0) {
    const h = new habits(nome, descricao, sequencia);
    this.habits.push(h);
    Store.salvar(this);
  }
  updateHabit(id, nome, descricao, sequencia) {
    const h = this.habits.find(h => h.id === id);
    if (!h) return false;
    h.nome = nome;
    h.descricao = descricao;
    h.sequencia = sequencia;
    Store.salvar(this);
    return true;
  }
  resetHabit(id) {
    const h = this.habits.find(h => h.id === id);
    if (!h) return false;
    h.zerar();
    Store.salvar(this);
    return true;
  }
  addDayToHabit(id) {
    const h = this.habits.find(h => h.id === id);
    if (!h) return false;
    h.incrementar();
    Store.salvar(this);
    return true;
  }
  deleteHabit(id) {
    const index = this.habits.findIndex(h => h.id === id);
    if (index === -1) return false;
    this.habits.splice(index, 1);
    Store.salvar(this);
    return true;
  }
}

let app = new App();
renderHabits();