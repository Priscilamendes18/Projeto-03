// Classe Aluno (Prototype)
class Aluno {
  constructor(nome, idade, curso, unidade, periodo) {
    this.nome = nome;
    this.idade = idade;
    this.curso = curso;
    this.unidade = unidade;
    this.periodo = periodo;
  }

  // Método clone para criar uma cópia do aluno
  clone() {
    return new Aluno(
      this.nome,
      this.idade,
      this.curso,
      this.unidade,
      this.periodo
    );
  }
}

// Singleton - Gerenciador de Alunos
class GerenciadorAlunos {
  constructor() {
    // Se já existir uma instância, retorna ela
    if (GerenciadorAlunos.instance) {
      return GerenciadorAlunos.instance;
    }

    this.listaAlunos = [];

    // Salva a instância única
    GerenciadorAlunos.instance = this;
  }

  adicionarAluno(aluno) {
    this.listaAlunos.push(aluno);
  }

  listarAlunos() {
    console.log("\n Lista de Alunos Matriculados:");
    this.listaAlunos.forEach((aluno, index) => {
      console.log(
        `${index + 1}. ${aluno.nome} - ${aluno.idade} anos - ${aluno.curso} (${aluno.periodo})`
      );
    });
  }
}

// TESTE DO SISTEMA

// 1. Testando Singleton
const siga1 = new GerenciadorAlunos();
const siga2 = new GerenciadorAlunos();

console.log("Singleton funcionando?", siga1 === siga2); // true

// 2. Criando Aluno Protótipo
const alunoPrototipo = new Aluno(
  "Aluno Base",
  0,
  "Análise de Sistemas",
  "Campus SP",
  "Noturno"
);

// 3. Criando clones (Prototype)

// João
const joao = alunoPrototipo.clone();
joao.nome = "João";
joao.idade = 20;

// Maria
const maria = alunoPrototipo.clone();
maria.nome = "Maria";
maria.idade = 22;

// 4. Adicionando ao Singleton
siga1.adicionarAluno(joao);
siga1.adicionarAluno(maria);

// 5. Listando alunos
siga1.listarAlunos();

// 6. Verificando se o protótipo não foi alterado
console.log("\n Protótipo original:");
console.log(alunoPrototipo);