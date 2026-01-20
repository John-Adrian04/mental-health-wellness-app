<script setup>
import { ref } from 'vue'
import { getAiMessage } from '../services/aiService'
import { fallbackMessages } from '../services/fallbackMessages'

const mood = ref("")
const loading = ref(false)
const chatHistory = ref([
  { sender: 'bot', text: '👋 Kumusta! Anong gusto mong pag-usapan ngayon?' }
])
const quickReplies = [
  { label: "😰 Stress", value: "stress" },
  { label: "😢 Malungkot", value: "sad" },
  { label: "😴 Pagod", value: "tired" },
  { label: "😟 Balisa", value: "anxious" },
  { label: "📝 I-type ko na lang", value: "custom" }
]
const showInput = ref(false)
const onlineMode = ref(true)

const askAI = async (prompt) => {
  chatHistory.value.push({ sender: 'user', text: prompt })
  loading.value = true

  let response = ""
  if (onlineMode.value) {
    try {
      response = await getAiMessage("Give a supportive message for someone who feels: " + prompt)
    } catch {
      response = fallbackMessages[Math.floor(Math.random() * fallbackMessages.length)]
    }
  } else {
    response = fallbackMessages[Math.floor(Math.random() * fallbackMessages.length)]
  }

  chatHistory.value.push({ sender: 'bot', text: response })
  loading.value = false
}

const handleQuickReply = (reply) => {
  if (reply.value === "custom") {
    showInput.value = true
  } else {
    askAI(reply.value)
  }
}

const submitCustomMood = () => {
  if (!mood.value.trim()) return
  askAI(mood.value)
  mood.value = ""
  showInput.value = false
}
</script>

<template>
  <div class="min-h-screen bg-gray-50 flex flex-col items-center p-4">
    <h1 class="text-xl font-bold text-blue-700 mb-4">🧠 Wellness Chatbot</h1>

    <!-- Chat Window -->
    <div class="w-full max-w-md bg-white rounded-lg shadow p-4 flex flex-col h-[70vh]">
      <div class="flex-1 overflow-y-auto space-y-3">
        <div
          v-for="(msg, index) in chatHistory"
          :key="index"
          :class="msg.sender === 'user' ? 'text-right' : 'text-left'"
        >
          <span
            :class="[
              'inline-block px-3 py-2 rounded-lg max-w-[80%] break-words',
              msg.sender === 'user'
                ? 'bg-blue-600 text-white'
                : 'bg-green-100 text-gray-800'
            ]"
          >
            {{ msg.text }}
          </span>
        </div>
        <div v-if="loading" class="text-left">
          <span class="inline-block px-3 py-2 rounded-lg bg-green-100 text-gray-600 animate-pulse">
            ...
          </span>
        </div>
      </div>

      <!-- Quick Replies -->
      <div v-if="!showInput" class="mt-4 grid grid-cols-2 gap-2">
        <button
          v-for="reply in quickReplies"
          :key="reply.value"
          @click="handleQuickReply(reply)"
          class="bg-gray-200 hover:bg-gray-300 px-3 py-2 rounded text-sm"
        >
          {{ reply.label }}
        </button>
      </div>

      <!-- Custom Input -->
      <div v-if="showInput" class="mt-4 flex space-x-2">
        <textarea
          v-model="mood"
          class="flex-1 border p-2 rounded-lg resize-none"
          rows="2"
          placeholder="I-type ang iyong nararamdaman..."
        ></textarea>
        <button
          @click="submitCustomMood"
          class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
        >
          ➤
        </button>
      </div>
    </div>

    <!-- Mode Switch -->
    <div class="mt-4">
      <button
        @click="onlineMode = !onlineMode"
        class="text-sm bg-gray-100 px-3 py-1 rounded hover:bg-gray-200"
      >
        {{ onlineMode ? "🌐 Online AI" : "📴 Offline Mode" }}
      </button>
    </div>

    <!-- Disclaimer -->
    <p class="text-xs text-gray-500 mt-2 text-center">
      ⚠️ Hindi ito medikal na AI. Para sa seryosong alalahanin, kumunsulta sa propesyonal.
    </p>
  </div>
</template>