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

          <v-form @submit.prevent="handleLogin">
            <v-text-field
              v-model="email"
              label="Email"
              type="email"
              prepend-inner-icon="mdi-email-outline"
              variant="outlined"
              class="mb-4"
              :rules="[rules.required, rules.email]"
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
              required
            />

            <div class="text-right mb-6">
              <router-link
                to="/forgot-password"
                class="text-decoration-none text-primary"
              >
                Forgot Password?
              </router-link>
            </div>

            <v-btn
              type="submit"
              color="primary"
              size="large"
              block
              class="mb-4"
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
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import BaseCard from '@/components/BaseCard.vue'

const router = useRouter()

const email = ref('')
const password = ref('')

const rules = {
  required: (value) => !!value || 'This field is required',
  email: (value) => {
    const pattern =
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    return pattern.test(value) || 'Invalid email address'
  }
}

const handleLogin = () => {
  // Handle login logic here
  console.log('Login:', { email: email.value, password: password.value })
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

