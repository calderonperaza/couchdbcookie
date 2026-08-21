import { boot } from 'quasar/wrappers'
import { createI18n } from 'vue-i18n'
import messages from '@/i18n'

export default boot(({ app }) => {
  const i18n = createI18n({
    legacy: false, // Habilita el uso de Composition API
    locale: 'es-ES', // Idioma por defecto
    fallbackLocale: 'es-ES',
    messages,
  })

  // Inyectar i18n en la app de Vue
  app.use(i18n)
})
