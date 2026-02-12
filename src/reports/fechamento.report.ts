import * as fs from 'fs';
import * as path from 'path';
import PDFDocument from 'pdfkit';

export function gerarPdfFechamento(dados: any): string {
  const pastaRelatorios = path.join(process.cwd(), 'relatorios');

  if (!fs.existsSync(pastaRelatorios)) {
    fs.mkdirSync(pastaRelatorios);
  }

  const fileName = `fechamento-${Date.now()}.pdf`;
  const filePath = path.join(pastaRelatorios, fileName);

  const doc = new PDFDocument({ margin: 40 });
  const stream = fs.createWriteStream(filePath);

  doc.pipe(stream);

  doc
    .fontSize(18)
    .text('RELATÓRIO DE FECHAMENTO DE CAIXA', {
      align: 'center',
    });

  doc.moveDown();
  doc.fontSize(12);

  doc.text(`Número do Relatório: ${dados.numeroRelatorio}`);
  doc.text(`Código Interno: ${dados.codigoInterno}`);
  doc.text(`Evento: ${dados.evento.nome}`);
  doc.text(`Responsável: ${dados.responsavel}`);
  doc.text(`Data: ${new Date().toLocaleString()}`);

  doc.moveDown();

  doc.text(`Total de Entradas: ${dados.totalEntradas}`);
  doc.text(`Valor Bruto: R$ ${dados.totalBruto.toFixed(2)}`);
  doc.text(`Alimentação: R$ ${dados.alimentacao.toFixed(2)}`);
  doc.text(`Total de Despesas: R$ ${dados.totalDespesas.toFixed(2)}`);
  doc.text(`Valor Líquido: R$ ${dados.totalLiquido.toFixed(2)}`);

  doc.end();

  return filePath;
}
