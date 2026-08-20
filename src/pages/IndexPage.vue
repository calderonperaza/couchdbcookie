<template>
  <q-page class="q-pa-md flex flex-center">
    <q-card style="width: 400px; max-width: 90vw">
      <q-card-section>
        <div class="text-h6">Conexión CouchDB con Cookies</div>
      </q-card-section>

      <!-- Formulario de Login -->

      <!-- Panel del Usuario Autenticado -->
      <q-card-section>
        <div class="text-subtitle1 text-positive q-mb-md">Bienvenido,</div>

        <q-btn
          label="Obtener Bases de Datos"
          color="secondary"
          class="full-width q-mb-sm"
          @click="obtenerDatos"
        />
        <q-btn
          label="Iniciar Cookie"
          color="negative"
          class="full-width q-mb-sm"
          @click="crearcookie"
        />
        <q-btn
          label="Cerrar Sesión"
          color="negative"
          class="full-width q-mb-sm"
          @click="borrarcookie"
        />

        <q-list v-if="datos.length > 0" bordered separator class="q-mt-md">
          <q-item-label header>Tareas</q-item-label>
          <q-item v-for="item in datos" :key="item.id">
            <q-item-section>{{ item.nombre }}</q-item-section>
          </q-item>
        </q-list>
      </q-card-section>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref } from 'vue'
import { couchApi } from '../boot/axios'
import { useQuasar } from 'quasar'

const $q = useQuasar()

const datos = ref([])

// Iniciar sesión (CouchDB creará la cookie AuthSession)
const crearcookie = async () => {
  try {
    const res = await couchApi.post('/_session', {
      name: 'ejemplo',
      password: 'ejemplo1234',
    })

    if (res.data.ok) {
      $q.notify({ type: 'positive', message: 'Sesión iniciada correctamente' })
      console.log('Sesión iniciada correctamente', res.data)
    }
  } catch (error) {
    console.log(error)
    $q.notify({
      type: 'negative',
      message: 'Credenciales inválidas o error de CORS',
    })
  }
}

// Obtener datos (Las cookies se envían solas gracias a withCredentials: true)
async function obtenerDatos() {
  try {
    const res = await couchApi.get('tareas/_all_docs?include_docs=true')
    console.log('Datos obtenidos:', res.data)
    datos.value = res.data.rows.map((row) => row.doc)
  } catch (err) {
    console.error(err)
    $q.notify({ type: 'negative', message: 'Error al consultar CouchDB' })
  }
}

// Cerrar sesión
const borrarcookie = async () => {
  try {
    await couchApi.delete('/_session')
    datos.value = []

    $q.notify({ type: 'info', message: 'Sesión cerrada' })
  } catch (err) {
    console.error(err)
  }
}
</script>
