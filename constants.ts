
import { Product } from './types';

const rawProductData = `
CONTROL ID;IDUHF/LITE;Controlador de Acesso com leitor UHF - iDUHF Lite_Regras de acesso customizáveis e relatórios de acessos, Opera como controladora autônoma, Armazena até 200.000 usuários, Proteção IP65, Distância de leitura de até 12 metros; R$ 1.299,00
CONTROL ID;IDFACEPRO/FP/A;Controlador de Acesso iDFace_Reconhecimento Facial (10mil faces) + SIP + Proximidade 125 kHz ASK; R$ 1.099,00
CONTROL ID;IDFACEPRO/FP/A;Controlador de Acesso iDFace_Reconhecimento Facial (10mil faces) + SIP + Proximidade 125 kHz ASK; R$ 799,00
CONTROL ID;IDBLOCKNEXT/PT/2FP/A;Catraca iDBlock Next_iDBlock Next Facial Pintada com 2 Faciais + Prox. 125 kHz; R$ 4.500,00
DCWORLD;DC - 10001;SWITCH 24P + 2P UPLINK SFP GIGA POE 380W; R$ 1.499,00
HIKVISION;DS-K1T672MX HIK;Facial 672 Hikvision; R$ 999,00
HIKVISION;DS-K1T673DX;Terminal de Reconhecimento Facial,Vídeo porteiro; R$ 1.199,00
MEGATRON;CAT5E;CABO LAN CAT5E U/UTP 4PX24 AWG; R$ 595,00
NICE;10005552;RECEPTOR RF RTX3004; R$ 329,00
NICE;10005554;RECEPTOR MULTIFUNCAO RMF3004; R$ 699,00
NICE;10005555;CONTROLADOR MODULO GUARITA MG3000; R$ 799,00
NICE;10005931;TAG VEICULAR CR5A; R$ 4,75
NICE;20007254;CONTROLE REMOTO DIG RF 3TB NICE AZ-10; R$ 23,00
NICE;10006793;WEGO BOTAO DE SAIDA; R$ 128,00
NICE;10006846;WEGO TECLADO + RFID (STAND ALONE); R$ 242,00
NICE;10007045;TAG VEICULAR CR4 ANTI METAL; R$ 17,25
NICE;10007184;10007184 - ANTENA TAG UHF RTAG3010; R$ 1.999,00
NICE;10007240;LEITOR FACIAL FR410; R$ 659,00
NICE;10007241;LEITOR FACIAL FR720; R$ 999,00
PAPAIZ ASSA ABLOY;AA-MP100CZ;MOVIMENTADOR AUTOMATICO PORTA PIVO CINZA; R$ 1.499,00
PAPAIZ ASSA ABLOY;AA-BERNANF-VD;BOTOEIRA EMERGENCIA (NA/NF) REARMÁVEL - VERDE; R$ 175,00
PAPAIZ ASSA ABLOY;AA-AIMNA/NF;BOTOEIRA COM SENSOR IR CAIXA METALICA SOBREPOR; R$ 145,00
PAPAIZ ASSA ABLOY;AA-ERL200P;FECHADURA ELETRICA SOBREPOR 12V P/ PORTAO PRETA S/ SENSOR; R$ 119,00
PAPAIZ ASSA ABLOY;AA-FC12RI;FECHO ELETRICO 12V 0,4A REVERSIVEL ACABAMENTO INOX; R$ 93,00
PAPAIZ ASSA ABLOY;AA-EI180ZL;KIT ELETROIMA 180KG COM SUPORTE ZL CX ALUM SEM SENSOR; R$ 175,00
PAPAIZ ASSA ABLOY;AA-EI120ZL;ELETROÍMÃ 120KG COM SUPORTE ZL CX ALUMÍNIO SEM SENSOR; R$ 175,00
PAPAIZ ASSA ABLOY;AA-FM100PB;FECHADURA ELETRON DIGITAL BLE C/ MACANETA PRETA; R$ 999,00
`;

export const PRODUCTS: Product[] = rawProductData
  .trim()
  .split('\n')
  .map((line, index) => {
    const parts = line.split(';');
    if (parts.length < 4) return null;

    const [marca, modelo, descricao, precoStr] = parts;

    const preco = parseFloat(
      precoStr
        .replace('R$', '')
        .trim()
        .replace(/\./g, '')
        .replace(',', '.')
    );

    if (isNaN(preco)) return null;

    return {
      id: `${modelo.trim()}-${index}`,
      marca: marca.trim(),
      modelo: modelo.trim(),
      descricao: descricao.trim().replace(/_/g, ', '),
      preco: preco,
    };
  })
  .filter((p): p is Product => p !== null);

export const BRINDE_OPTIONS = [
  'PatchCord 1,5m + Medidor de Cabos',
  'Alicate de Crimpar + Fonte 12V',
];

export const WHATSAPP_NUMBER = "5531983053188";
