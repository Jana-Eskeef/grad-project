<template>
  <v-container fluid class="fill-height">
    <v-row align="center" justify="center" class="fill-height">
      <v-col cols="12" sm="10" md="8" lg="5" xl="4">
        <BaseCard>
          <v-card-title class="font text-center mb-2 pa-0">
            Reset Password
          </v-card-title>
          <v-card-subtitle class="text-center mb-8 pa-0">
            Enter your new password below.
          </v-card-subtitle>

          <v-alert
            v-if="error"
            type="error"
            variant="tonal"
            class="mb-4"
            closable
            @click:close="clearError"
          >
            {{ error }}
          </v-alert>

          <v-alert
            v-if="success"
            type="success"
            variant="tonal"
            class="mb-4"
          >
            Password reset successfully! Redirecting to login...
          </v-alert>

          <v-form ref="form" @submit.prevent="handleResetPassword">
            <v-text-field
              v-model="password"
              label="New Password"
              type="password"
              prepend-inner-icon="mdi-lock-outline"
              variant="outlined"
              class="mb-4"
              :rules="[rules.required, rules.passwordMin]"
              :disabled="loading || success"
              required
            />

            <v-text-field
              v-model="passwordConfirmation"
              label="Confirm New Password"
              type="password"
              prepend-inner-icon="mdi-lock-check-outline"
              variant="outlined"
              class="mb-6"
              :rules="[rules.required, rules.passwordMatch]"
              :disabled="loading || success"
              required
            />

            <v-btn
              type="submit"
              color="primary"
              size="large"
              block
              class="mb-4"
              :loading="loading"
              :disabled="loading || success"
            >
              Reset Password
            </v-btn>

            <v-btn
              variant="text"
              color="primary"
              size="large"
              block
              :to="{ name: 'Login' }"
              :disabled="loading"
            >
              Back to Login
            </v-btn>
          </v-form>
        </BaseCard>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useStore } from 'vuex'
import BaseCard from '@/components/BaseCard.vue'

const router = useRouter()
const route = useRoute()
const store = useStore()

const password = ref('')
const passwordConfirmation = ref('')
const form = ref(null)
const success = ref(false)
const email = ref('')
const token = ref('')
let errorTimeout = null

const loading = computed(() => store.getters['auth/loading'])
const error = computed(() => store.getters['auth/error'])

const rules = {
  required: (value) => !!value || 'This field is required',
  passwordMin: (value) => (value && value.length >= 8) || 'Password must be at least 8 characters',
  passwordMatch: (value) => value === password.value || 'Passwords do not match'
}

onMounted(() => {
  const queryEmail = route.query.email
  const pathToken = route.params.token
  const queryToken = route.query.token

  const resetToken = pathToken || queryToken

  if (!queryEmail || !resetToken) {
    store.commit('auth/SET_ERROR', 'Invalid reset link. Please request a new password reset.')
    router.push({ name: 'ForgotPassword' })
    return
  }

  email.value = queryEmail
  token.value = resetToken
})

const clearError = () => {
  if (errorTimeout) {
    clearTimeout(errorTimeout)
    errorTimeout = null
  }
  store.dispatch('auth/clearError')
}

watch(error, (newError) => {
  if (errorTimeout) {
    clearTimeout(errorTimeout)
  }
  
  if (newError) {
    errorTimeout = setTimeout(() => {
      clearError()
    }, 5000)
  }
})

const handleResetPassword = async () => {
  const { valid } = await form.value.validate()
  if (!valid) return

  const result = await store.dispatch('auth/resetPassword', {
    email: email.value,
    token: token.value,
    password: password.value,
    password_confirmation: passwordConfirmation.value
  })

  if (result.success) {
    success.value = true
    setTimeout(() => {
      router.push({ name: 'Login' })
    }, 2000)
  }
}
</script>

<style scoped>
.fill-height {
  min-height: 100vh;
}
.font {
  font-size: x-large;
  font-weight: bold;
}
</style>

