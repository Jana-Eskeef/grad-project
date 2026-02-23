<template>
  <v-container class="mt-4" fluid>
    <v-row align="center" justify="center">
      <v-col cols="12" sm="10" md="8" lg="5" xl="4">
        <!-- <div class="text-center mb-6">
          <v-avatar color="primary" size="48" class="mb-2">
            <v-icon icon="mdi-folder-multiple" color="white" size="32" />
          </v-avatar>
          <h1 class="text-h5 font-weight-bold">ProjectFlow</h1>
        </div> -->

        <BaseCard>
          <v-card-title class="font text-center mb-2 pa-0">
            Welcome Back!
          </v-card-title>
          <v-card-subtitle class="text-center mb-4 pa-0">
            Login to your ProjectFlow account.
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

          <v-form ref="form" @submit.prevent="handleLogin">
            <v-text-field
              v-model="email"
              label="Email"
              type="email"
              prepend-inner-icon="mdi-email-outline"
              variant="outlined"
              class="mb-4"
              :rules="[rules.required, rules.email]"
              :disabled="loading"
              required
            />

            <v-text-field
              v-model="password"
              label="Password"
              type="password"
              prepend-inner-icon="mdi-lock-outline"
              variant="outlined"
              class="mb-2"
              :rules="[rules.required]"
              :disabled="loading"
              required
            />

            <div class="text-right mb-6">
              <v-btn
                variant="text"
                color="primary"
                size="small"
                :to="{ name: 'ForgotPassword' }"
                :disabled="loading"
              >
                Forgot Password?
              </v-btn>
            </div>

            <v-btn
              type="submit"
              color="primary"
              size="large"
              block
              class="mb-4"
              :loading="loading"
              :disabled="loading"
            >
              Login
            </v-btn>

            <v-btn
              variant="outlined"
              color="primary"
              size="large"
              block
              :to="{ name: 'Register' }"
            >
              Create an Account
            </v-btn>
          </v-form>
        </BaseCard>

        <div class="text-center mt-6">
          <v-btn
            variant="text"
            color="grey-darken-1"
            size="small"
            class="mx-2"
          >
            Privacy Policy
          </v-btn>
          <v-btn
            variant="text"
            color="grey-darken-1"
            size="small"
            class="mx-2"
          >
            Terms of Service
          </v-btn>
        
        </div>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, computed, watch } from 'vue'
import { useRouter, useRoute } from 'vue-router'
import { useStore } from 'vuex'
import BaseCard from '@/components/BaseCard.vue'

const router = useRouter()
const route = useRoute()
const store = useStore()

const email = ref('')
const password = ref('')
const form = ref(null)
let errorTimeout = null

const loading = computed(() => store.getters['auth/loading'])
const error = computed(() => store.getters['auth/error'])

const rules = {
  required: (value) => !!value || 'This field is required',
  email: (value) => {
    const pattern =
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    return pattern.test(value) || 'Invalid email address'
  }
}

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

const handleLogin = async () => {
  const { valid } = await form.value.validate()
  if (!valid) return

  const result = await store.dispatch('auth/login', {
    email: email.value,
    password: password.value
  })

  if (result.success) {
    const redirectPath = route.query.redirect || '/home'
    router.push(redirectPath)
  }
}
</script>

<style scoped>
.fill-height {
  min-height: 100vh;
}
.font
{
  font-size: x-large;
}
</style>

