<template>
  <v-container fluid class="fill-height">
    <v-row align="center" justify="center" class="fill-height">
      <v-col cols="12" sm="10" md="8" lg="5" xl="4">
        <!-- <div class="text-center mb-6">
          <v-avatar color="primary" size="48" class="mb-2">
            <v-icon icon="mdi-folder-multiple" color="white" size="32" />
          </v-avatar>
          <h1 class="text-h5 font-weight-bold">ProjectFlow</h1>
        </div> -->

        <BaseCard>
          <v-card-title class="font text-center mb-2 pa-0">
            Forgot Password
          </v-card-title>
          <v-card-subtitle class="text-center mb-8 pa-0">
            Enter your email address to to
            reset your password.
          </v-card-subtitle>

          <v-form @submit.prevent="handleReset">
            <v-text-field
              v-model="email"
              label="Email"
              type="email"
              prepend-inner-icon="mdi-email-outline"
              variant="outlined"
              class="mb-6"
              :rules="[rules.required, rules.email]"
              required
            />

            <v-btn
              type="submit"
              color="primary"
              size="large"
              block
              class="mb-4"
            >
              Send Password Reset Email
            </v-btn>

            <v-btn
              variant="text"
              color="primary"
              size="large"
              block
              :to="{ name: 'Login' }"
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
import { ref } from 'vue'
import BaseCard from '@/components/BaseCard.vue'

const email = ref('')

const rules = {
  required: (value) => !!value || 'This field is required',
  email: (value) => {
    const pattern =
      /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
    return pattern.test(value) || 'Invalid email address'
  }
}

const handleReset = () => {
  // Handle password reset logic here
  console.log('Password reset requested for:', email.value)
}
</script>

<style scoped>
.fill-height {
  min-height: 100vh;
}
.font
{
  font-size: x-large;
  font-weight: bold;
}
</style>

