<template>
  <div class="container mt-4">
    <h1 class="mb-4">SzélerőműParkKezelő</h1>

    <!-- Megyeválasztó legördülő -->
    <div class="row mb-4">
      <div class="col-md-6">
        <label for="megyeSelect" class="form-label fw-bold">Válasszon megyét:</label>
        <select
          id="megyeSelect"
          class="form-select"
          @change="megyeValasztva"
        >
          <option value="">-- Kérem válasszon --</option>
          <option
            v-for="megye in store.megyek"
            :key="megye.id"
            :value="megye.id"
          >
            {{ megye.nev }}
          </option>
        </select>
      </div>
    </div>


    <template v-if="store.kivalasztottMegyeId">


      <div v-if="store.szurtHelyszinek.length === 0" class="alert alert-warning">
        A kiválasztott megyében nincs telepített szélerőmű.
      </div>


      <template v-else>
        <!-- Összesítés kártya -->
        <div class="row mb-4">
          <div class="col-md-6">
            <div class="card border-success">
              <div class="card-header bg-success text-white fw-bold">
                Összesített adatok
              </div>
              <div class="card-body">
                <p>Összes torony: <strong>{{ store.osszesitett.darab }} db</strong></p>
                <p>Összteljesítmény: <strong>{{ store.osszesitett.teljesitmenyKW }} kW
                  ({{ store.osszesitett.teljesitmenyMW }} MW)</strong></p>
              </div>
            </div>
          </div>
        </div>

        <!-- Helyszínek táblázata -->
        <div class="row">
          <div class="col-12">
            <table class="table table-striped table-hover">
              <thead class="table-dark">
                <tr>
                  <th>Helyszín neve</th>
                  <th>Tornyok (db)</th>
                  <th>Teljesítmény (kW)</th>
                  <th>Részletek</th>
                </tr>
              </thead>
              <tbody>
                <tr
                  v-for="helyszin in store.szurtHelyszinek"
                  :key="helyszin.id"
                >
                  <td>{{ helyszin.nev }}</td>
                  <td>{{ toronyDarab(helyszin.id) }}</td>
                  <td>{{ toronyTeljesitmeny(helyszin.id) }}</td>
                  <td>
                    <router-link
                      :to="{ name: 'ToronyReszletek', params: { helyszinId: helyszin.id }}"
                      class="btn btn-sm btn-primary"
                    >
                      Megtekint
                    </router-link>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </template>
    </template>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useSzeleromuStore } from '@/stores/szeleromuStore'

const store = useSzeleromuStore()

onMounted(() => {
  store.fetchAdatok()
})

function megyeValasztva(event) {
  const id = parseInt(event.target.value)
  store.kivalasztottMegyeId = isNaN(id) ? null : id
}

// Összesítő torony darabszám egy helyszínre
function toronyDarab(helyszinId) {
  return store.tornyok
    .filter(t => t.helyszinid === helyszinId)
    .reduce((sum, t) => sum + t.darab, 0)
}

// Összes teljesítmény egy helyszínre
function toronyTeljesitmeny(helyszinId) {
  return store.tornyok
    .filter(t => t.helyszinid === helyszinId)
    .reduce((sum, t) => sum + t.darab * t.teljesitmeny, 0)
}
</script>

