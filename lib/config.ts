import fs from 'fs'
import path from 'path'
import yaml from 'js-yaml'

export interface AppConfig {
  api: {
    url: string
    model: string
  }
  parameters: {
    temperature: number
    max_tokens: number
    top_p: number
    frequency_penalty: number
    presence_penalty: number
  }
  system_prompt: string
  app: {
    name: string
    description: string
    max_message_length: number
    enable_chat_history: boolean
  }
}

let cachedConfig: AppConfig | null = null

export function getConfig(): AppConfig {
  if (cachedConfig) {
    return cachedConfig
  }

  const configPath = path.join(process.cwd(), 'config.yaml')
  const fileContents = fs.readFileSync(configPath, 'utf8')
  const config = yaml.load(fileContents) as AppConfig

  cachedConfig = config
  return config
}

