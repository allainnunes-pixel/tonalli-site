/**
 * Painel Migração RM Cloud — monitoramento central de acessos
 * -----------------------------------------------------------
 * Como ligar (1 autorização do Allain, ~2 minutos):
 * 1. Abra a planilha de acessos > Extensões > Apps Script.
 * 2. Cole este código inteiro e salve.
 * 3. Implantar > Nova implantação > App da Web.
 *    Executar como: Eu | Quem tem acesso: Qualquer pessoa.
 * 4. Copie a URL /exec e cole em MONITOR_ENDPOINT no
 *    migracao-rm-cloud/index.html (ou mande para o Muse colar).
 * A partir daí, cada abertura/login/compartilhamento do painel,
 * de qualquer aparelho, vira uma linha na aba "Acessos painel".
 * Sem senhas: só usuário escolhido, data/hora, origem e aparelho (LGPD).
 */
function doPost(e) {
  var ss = SpreadsheetApp.getActiveSpreadsheet();
  var sh = ss.getSheetByName('Acessos painel') || ss.insertSheet('Acessos painel');
  if (sh.getLastRow() === 0) {
    guardarHashSenhaThiago_(d);
  sh.appendRow(['quando', 'evento', 'usuario', 'origem', 'aparelho', 'pagina', 'recebido_em']);
  }
  var d = {};
  try { d = JSON.parse(e.postData.contents || '{}'); } catch (err) {}
  guardarHashSenhaThiago_(d);
  sh.appendRow([
    d.quando || '', d.tipo || '', d.usuario || '', d.origem || '',
    d.aparelho || '', d.pagina || '', new Date()
  ]);
  return ContentService.createTextOutput('ok');
}

/**
 * Senha do Thiago (registro central):
 * o painel envia só o HASH da senha nova (tipo=definir_senha_thiago),
 * nunca a senha. Guardamos o hash em Script Properties para auditoria;
 * a ativação no aparelho dele é pelo link de 48h da mensagem.
 */
function guardarHashSenhaThiago_(d) {
  if (d && d.tipo === 'definir_senha_thiago' && d.hash) {
    PropertiesService.getScriptProperties().setProperties({
      thiago_senha_hash: String(d.hash),
      thiago_senha_em: d.quando || new Date().toISOString()
    });
  }
}
