// Banco local (IndexedDB, via Dexie). Fica só neste aparelho.
// O nome e o histórico de versões continuam iguais aos do app anterior, para abrir o mesmo
// banco sem mexer em nada que já esteja guardado. Este app só usa a tabela "cofre".
import Dexie, { type EntityTable } from "dexie";

/** Senha guardada no cofre. Fica só neste aparelho, de propósito. */
export interface SenhaCofre {
  id: "unica";
  senha: string;
  criadaEm: string;
}

class Banco extends Dexie {
  cofre!: EntityTable<SenhaCofre, "id">;

  constructor() {
    super("game-life");
    // Esquemas antigos repetidos tal como eram: assim o banco existente abre na mesma versão
    // e nenhuma tabela é apagada.
    this.version(1).stores({ agua: "++id, dia", dias: "dia", configuracoes: "id" });
    this.version(2).stores({ glicose: "++id, dia", treinos: "++id, dia", marcacoes: "++id, dia" });
    this.version(3).stores({ habitos: "++id, dia, tipo", recompensas: "++id" });
    this.version(4).stores({ compras: "++id, itemId" });
    this.version(5).stores({ sensor: "ts, dia", sincronizacoes: "++id, dia" });
    this.version(6).stores({ metas: "id", registrosMeta: "id, dia, metaId" });
    this.version(7).stores({ vasos: "id", regas: "id, dia, vasoId" });
    this.version(8).stores({ diasSensor: "dia" });
    this.version(9).stores({ cofre: "id" });
    this.version(10).stores({ brasa: "id, dia" });
  }
}

export const db = new Banco();
