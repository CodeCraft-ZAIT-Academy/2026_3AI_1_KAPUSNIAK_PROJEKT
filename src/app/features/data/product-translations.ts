export interface ProductTranslation {
  title: string;
  description: string;
}

export const productTranslations: Record<number, ProductTranslation> = {

  6: {
    title: 'Parfum Calvin Klein CK One',
    description: 'Univerzálna vôňa so sviežimi tónmi, vhodná na každodenné používanie. Ideálny darček pre každého milovníka parfumov.'
  },

  34: {
    title: 'Káva Nescafé',
    description: 'Kvalitná káva Nescafé dostupná v rôznych zmesiach. Skvelý darček pre milovníkov kávy.'
  },

  48: {
    title: 'Bambusová kuchynská obracačka',
    description: 'Praktická kuchynská pomôcka z ekologického bambusu, vhodná na obracanie, miešanie a servírovanie jedál.'
  },

  52: {
    title: 'Panvica Wok z uhlíkovej ocele',
    description: 'Univerzálna panvica vhodná na prípravu rôznych jedál. Praktický darček pre každého, kto rád varí.'
  },

  62: {
    title: 'Forma na ľadové kocky',
    description: 'Praktická forma na prípravu ľadových kociek. Užitočný doplnok do každej domácnosti.'
  },

  65: {
    title: 'Box na jedlo',
    description: 'Praktická nádoba s priehradkami na prenášanie jedla. Vhodná do práce, školy alebo na výlety.'
  },

  67: {
    title: 'Stojan na hrnčeky',
    description: 'Štýlový stojan na prehľadné uloženie hrnčekov. Praktický a dekoratívny doplnok do kuchyne.'
  }

};