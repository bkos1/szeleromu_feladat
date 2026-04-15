import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useSzeleromuStore = defineStore('szeleromu', () => {
  // --- Állapotok ---
  const megyek = ref([])
  const helyszinek = ref([])
  const tornyok = ref([])
  const kivalasztottMegyeId = ref(null)

  // --- Adatok lekérése ---
  async function fetchAdatok() {
    const [megyeRes, helyszinRes, toronyRes] = await Promise.all([
      fetch('http://localhost:3000/megye'),
      fetch('http://localhost:3000/helyszin'),
      fetch('http://localhost:3000/torony')
    ])

    megyek.value = await megyeRes.json()

    const helyszinAdat = await helyszinRes.json()
    helyszinek.value = helyszinAdat.map(h => ({
      ...h,
      id: parseInt(h.id),
      megyeid: parseInt(h.megyeid)
    }))

    const toronyAdat = await toronyRes.json()
    tornyok.value = toronyAdat.map(t => ({
      ...t,
      id: parseInt(t.id),
      darab: parseInt(t.darab),
      teljesitmeny: parseInt(t.teljesitmeny),
      kezdev: parseInt(t.kezdev),
      helyszinid: parseInt(t.helyszinid)
    }))
  }

  // --- Szűrt helyszínek a kiválasztott megyéhez ---
  const szurtHelyszinek = computed(() => {
    if (!kivalasztottMegyeId.value) return []
    return helyszinek.value.filter(
      h => h.megyeid === kivalasztottMegyeId.value
    )
  })

  // --- Összesített adatok ---
  const osszesitett = computed(() => {
    let darab = 0
    let teljesitmeny = 0
    for (const helyszin of szurtHelyszinek.value) {
      const kapcsolodoTornyok = tornyok.value.filter(
        t => t.helyszinid === helyszin.id
      )
      for (const torony of kapcsolodoTornyok) {
        darab += torony.darab
        teljesitmeny += torony.darab * torony.teljesitmeny
      }
    }
    return {
      darab,
      teljesitmenyKW: teljesitmeny,
      teljesitmenyMW: (teljesitmeny / 1000).toFixed(2)
    }
  })

  return {
    megyek,
    helyszinek,
    tornyok,
    kivalasztottMegyeId,
    fetchAdatok,
    szurtHelyszinek,
    osszesitett
  }
})