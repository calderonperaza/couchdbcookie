<template>
  <q-layout view="lHh Lpr lFf">
    <q-header elevated>
      <q-toolbar>
        <q-btn flat dense round icon="menu" aria-label="Menu" @click="toggleLeftDrawer" />

        <q-toolbar-title> Quasar App </q-toolbar-title>
        <!-- SELECTOR DE IDIOMA -->
        <q-select
          v-model="locale"
          :options="langOptions"
          dense
          borderless
          emit-value
          map-options
          options-dense
          dark
          style="min-width: 120px"
        >
          <template v-slot:prepend>
            <q-icon name="language" />
          </template>
        </q-select>

        <div>Quasar v{{ $q.version }}</div>
      </q-toolbar>
    </q-header>

    <q-drawer v-model="leftDrawerOpen" show-if-above bordered>
      <q-list>
        <q-item-label header> Opciones de Menu con i18n </q-item-label>
        <q-item clickable>
          <q-item-section avatar>
            <q-icon name="home" />
          </q-item-section>
          <q-item-section>
            <q-item-label>{{ $t('nav.home') }}</q-item-label>
          </q-item-section>
        </q-item>
        <q-item clickable>
          <q-item-section avatar>
            <q-icon name="dashboard" />
          </q-item-section>
          <q-item-section>
            <q-item-label>{{ $t('nav.dashboard') }}</q-item-label>
          </q-item-section>
        </q-item>

        <q-item clickable>
          <q-item-section avatar>
            <q-icon name="person" />
          </q-item-section>
          <q-item-section>
            <q-item-label>{{ $t('nav.profile') }}</q-item-label>
          </q-item-section>
        </q-item>
      </q-list>
      <!-- un boton guardar -->
      <q-btn :label="$t('actions.save')" color="primary" @click="guardar" />
    </q-drawer>

    <q-page-container>
      <router-view />
    </q-page-container>
  </q-layout>
</template>

<script setup>
import { ref } from 'vue'
import { useQuasar } from 'quasar'
import { useI18n } from 'vue-i18n' //para uso en javascript unicamente en template no es necesario

const $q = useQuasar()
const { t, locale } = useI18n() //para uso en javascript unicamente en template no es necesario

const leftDrawerOpen = ref(false)

const langOptions = [
  { label: 'Español', value: 'es-ES' },
  { label: 'English', value: 'en-US' },
]

function toggleLeftDrawer() {
  leftDrawerOpen.value = !leftDrawerOpen.value
}

function guardar() {
  // Simular una acción de guardado
  console.log('Guardando datos...')
  // Mostrar un mensaje de éxito usando i18n
  $q.notify({
    type: 'positive',
    message: t('actions.savemessageok'),
  })
}
</script>
