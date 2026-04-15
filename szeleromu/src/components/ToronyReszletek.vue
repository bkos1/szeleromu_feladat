<template>
  <div class="container mt-4">
    <button @click="$router.back()" class="btn btn-secondary mb-3">
      ← Vissza
    </button>

    <h2>{{ helyszin?.nev }} – Toronyok részletei</h2>

    <div
      v-for="torony in kapcsolodoTornyok"
      :key="torony.id"
      class="card mb-3"
    >
      <div class="card-body">
        <h5 class="card-title">Torony #{{ torony.id }}</h5>
        <ul class="list-group list-group-flush">
          <li class="list-group-item">Darabszám: {{ torony.darab }} db</li>
          <li class="list-group-item">Egységteljesítmény: {{ torony.teljesitmeny }} kW</li>
          <li class="list-group-item">Üzembe helyezés éve: {{ torony.kezdev }}</li>
          <li class="list-group-item">
            Összteljesítmény: {{ torony.darab * torony.teljesitmeny }} kW
          </li>
        </ul>
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import { useSzeleromuStore } from '@/stores/szeleromuStore'

const route = useRoute()
const store = useSzeleromuStore()

const helyszinId = computed(() => parseInt(route.params.helyszinId))

const helyszin = computed(() =>
  store.helyszinek.find(h => h.id === helyszinId.value)
)

const kapcsolodoTornyok = computed(() =>
  store.tornyok.filter(t => t.helyszinid === helyszinId.value)
)
</script>
