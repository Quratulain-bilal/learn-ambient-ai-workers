import { fauxProvider } from "@earendil-works/pi-ai";
import { createModels } from "@earendil-works/pi-ai/models";
import { groqProvider } from "@earendil-works/pi-ai/providers/groq";

// The model port: the only code that talks to a model.
// Nothing outside this folder may import a model client (see ARCHITECTURE.md).

export interface ModelSettings {
  MODEL_PROVIDER?: string;
  PI_MODEL_ID?: string;
}

export type Faux = ReturnType<typeof fauxProvider>;
export type Models = ReturnType<typeof createModels>;

export interface ModelAccess {
  models: Models;
  model: { provider: string; modelId: string };
  faux?: Faux;
}

/** One provider for now (step 3 adds the second); the faux provider in tests. */
export function createModelAccess(settings: ModelSettings, existingFaux?: Faux): ModelAccess {
  const models = createModels();
  if (settings.MODEL_PROVIDER === "faux") {
    const faux = existingFaux ?? fauxProvider();
    models.setProvider(faux.provider);
    const model = faux.getModel();
    return { models, model: { provider: model.provider, modelId: model.id }, faux };
  }
  models.setProvider(groqProvider());
  return {
    models,
    model: { provider: "groq", modelId: settings.PI_MODEL_ID ?? "openai/gpt-oss-120b" },
  };
}
