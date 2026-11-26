export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      admin_tokens_cache: {
        Row: {
          created_at: string
          expires_at: string
          id: string
          token: string
          updated_at: string
        }
        Insert: {
          created_at?: string
          expires_at: string
          id: string
          token: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          expires_at?: string
          id?: string
          token?: string
          updated_at?: string
        }
        Relationships: []
      }
      ai_agents: {
        Row: {
          avatar_url: string | null
          created_at: string
          description: string | null
          display_name: string
          id: string
          is_active: boolean
          max_tokens: number
          model: string
          name: string
          personality: string | null
          provider: string
          respond_with_audio: boolean | null
          system_prompt: string
          temperature: number
          tts_enabled: boolean | null
          tts_model: string | null
          updated_at: string
          voice_id: string | null
          voice_name: string | null
          voice_similarity_boost: number | null
          voice_speed: number | null
          voice_stability: number | null
          voice_style: number | null
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          description?: string | null
          display_name: string
          id?: string
          is_active?: boolean
          max_tokens?: number
          model?: string
          name: string
          personality?: string | null
          provider?: string
          respond_with_audio?: boolean | null
          system_prompt: string
          temperature?: number
          tts_enabled?: boolean | null
          tts_model?: string | null
          updated_at?: string
          voice_id?: string | null
          voice_name?: string | null
          voice_similarity_boost?: number | null
          voice_speed?: number | null
          voice_stability?: number | null
          voice_style?: number | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          description?: string | null
          display_name?: string
          id?: string
          is_active?: boolean
          max_tokens?: number
          model?: string
          name?: string
          personality?: string | null
          provider?: string
          respond_with_audio?: boolean | null
          system_prompt?: string
          temperature?: number
          tts_enabled?: boolean | null
          tts_model?: string | null
          updated_at?: string
          voice_id?: string | null
          voice_name?: string | null
          voice_similarity_boost?: number | null
          voice_speed?: number | null
          voice_stability?: number | null
          voice_style?: number | null
        }
        Relationships: []
      }
      ai_interaction_logs: {
        Row: {
          agent_name: string
          content_type: string
          conversation_id: string | null
          created_at: string
          error_message: string | null
          id: string
          input_tokens: number | null
          model: string | null
          output_tokens: number | null
          provider: string | null
          response_time_ms: number | null
          success: boolean
          tool_approved: boolean | null
          tool_used: string | null
        }
        Insert: {
          agent_name: string
          content_type?: string
          conversation_id?: string | null
          created_at?: string
          error_message?: string | null
          id?: string
          input_tokens?: number | null
          model?: string | null
          output_tokens?: number | null
          provider?: string | null
          response_time_ms?: number | null
          success?: boolean
          tool_approved?: boolean | null
          tool_used?: string | null
        }
        Update: {
          agent_name?: string
          content_type?: string
          conversation_id?: string | null
          created_at?: string
          error_message?: string | null
          id?: string
          input_tokens?: number | null
          model?: string | null
          output_tokens?: number | null
          provider?: string | null
          response_time_ms?: number | null
          success?: boolean
          tool_approved?: boolean | null
          tool_used?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ai_interaction_logs_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "whatsapp_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_providers: {
        Row: {
          config: Json | null
          created_at: string
          display_name: string
          id: string
          is_active: boolean
          name: string
          provider_type: string
          secret_key_name: string | null
          updated_at: string
        }
        Insert: {
          config?: Json | null
          created_at?: string
          display_name: string
          id?: string
          is_active?: boolean
          name: string
          provider_type: string
          secret_key_name?: string | null
          updated_at?: string
        }
        Update: {
          config?: Json | null
          created_at?: string
          display_name?: string
          id?: string
          is_active?: boolean
          name?: string
          provider_type?: string
          secret_key_name?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      ai_support_pipeline: {
        Row: {
          assigned_to: string | null
          category: string
          contact_name: string | null
          contact_phone: string | null
          conversation_id: string | null
          created_at: string
          description: string | null
          detected_by: string | null
          id: string
          priority: string
          resolution: string | null
          sentiment: string | null
          status: string
          subject: string | null
          updated_at: string
        }
        Insert: {
          assigned_to?: string | null
          category?: string
          contact_name?: string | null
          contact_phone?: string | null
          conversation_id?: string | null
          created_at?: string
          description?: string | null
          detected_by?: string | null
          id?: string
          priority?: string
          resolution?: string | null
          sentiment?: string | null
          status?: string
          subject?: string | null
          updated_at?: string
        }
        Update: {
          assigned_to?: string | null
          category?: string
          contact_name?: string | null
          contact_phone?: string | null
          conversation_id?: string | null
          created_at?: string
          description?: string | null
          detected_by?: string | null
          id?: string
          priority?: string
          resolution?: string | null
          sentiment?: string | null
          status?: string
          subject?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ai_support_pipeline_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "whatsapp_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_tool_phone_rules: {
        Row: {
          allow_all: boolean
          allowed_tool_names: string[] | null
          blocked_tool_names: string[] | null
          contact_name: string | null
          created_at: string
          id: string
          is_active: boolean
          notes: string | null
          phone_number: string
          skip_approval: boolean
          updated_at: string
        }
        Insert: {
          allow_all?: boolean
          allowed_tool_names?: string[] | null
          blocked_tool_names?: string[] | null
          contact_name?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          notes?: string | null
          phone_number: string
          skip_approval?: boolean
          updated_at?: string
        }
        Update: {
          allow_all?: boolean
          allowed_tool_names?: string[] | null
          blocked_tool_names?: string[] | null
          contact_name?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          notes?: string | null
          phone_number?: string
          skip_approval?: boolean
          updated_at?: string
        }
        Relationships: []
      }
      ai_tools: {
        Row: {
          ai_callable: boolean
          ai_function_schema: Json | null
          allowed_agents: string[] | null
          category: string
          created_at: string
          description: string
          display_name: string
          edge_function: string | null
          id: string
          is_enabled: boolean
          name: string
          parameters: Json | null
          requires_approval: boolean
          risk_level: string
          updated_at: string
        }
        Insert: {
          ai_callable?: boolean
          ai_function_schema?: Json | null
          allowed_agents?: string[] | null
          category?: string
          created_at?: string
          description: string
          display_name: string
          edge_function?: string | null
          id?: string
          is_enabled?: boolean
          name: string
          parameters?: Json | null
          requires_approval?: boolean
          risk_level?: string
          updated_at?: string
        }
        Update: {
          ai_callable?: boolean
          ai_function_schema?: Json | null
          allowed_agents?: string[] | null
          category?: string
          created_at?: string
          description?: string
          display_name?: string
          edge_function?: string | null
          id?: string
          is_enabled?: boolean
          name?: string
          parameters?: Json | null
          requires_approval?: boolean
          risk_level?: string
          updated_at?: string
        }
        Relationships: []
      }
      audit_integracoes_access: {
        Row: {
          accessed_at: string | null
          action: string
          cliente_id: string
          id: string
          integracao_id: string
          ip_address: string | null
          user_agent: string | null
        }
        Insert: {
          accessed_at?: string | null
          action: string
          cliente_id: string
          id?: string
          integracao_id: string
          ip_address?: string | null
          user_agent?: string | null
        }
        Update: {
          accessed_at?: string | null
          action?: string
          cliente_id?: string
          id?: string
          integracao_id?: string
          ip_address?: string | null
          user_agent?: string | null
        }
        Relationships: []
      }
      audit_remetentes_access: {
        Row: {
          accessed_at: string | null
          action: string
          cliente_id: string
          id: string
          ip_address: string | null
          remetente_id: string
          user_agent: string | null
        }
        Insert: {
          accessed_at?: string | null
          action: string
          cliente_id: string
          id?: string
          ip_address?: string | null
          remetente_id: string
          user_agent?: string | null
        }
        Update: {
          accessed_at?: string | null
          action?: string
          cliente_id?: string
          id?: string
          ip_address?: string | null
          remetente_id?: string
          user_agent?: string | null
        }
        Relationships: []
      }
      cadastros_origem: {
        Row: {
          cliente_id: string
          created_at: string
          email_cliente: string | null
          id: string
          nome_cliente: string | null
          origem: string
          telefone_cliente: string | null
        }
        Insert: {
          cliente_id: string
          created_at?: string
          email_cliente?: string | null
          id?: string
          nome_cliente?: string | null
          origem?: string
          telefone_cliente?: string | null
        }
        Update: {
          cliente_id?: string
          created_at?: string
          email_cliente?: string | null
          id?: string
          nome_cliente?: string | null
          origem?: string
          telefone_cliente?: string | null
        }
        Relationships: []
      }
      celulares_override: {
        Row: {
          celular: string
          codigo_objeto: string
          created_at: string
          id: string
          observacao: string | null
          updated_at: string
        }
        Insert: {
          celular: string
          codigo_objeto: string
          created_at?: string
          id?: string
          observacao?: string | null
          updated_at?: string
        }
        Update: {
          celular?: string
          codigo_objeto?: string
          created_at?: string
          id?: string
          observacao?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      clientes_coleta_horarios: {
        Row: {
          ativo: boolean
          cnpj: string | null
          created_at: string
          endereco: string | null
          grupo: string | null
          horario_fim: string | null
          horario_inicio: string
          id: string
          motorista: string | null
          nome_cliente: string
          updated_at: string
        }
        Insert: {
          ativo?: boolean
          cnpj?: string | null
          created_at?: string
          endereco?: string | null
          grupo?: string | null
          horario_fim?: string | null
          horario_inicio?: string
          id?: string
          motorista?: string | null
          nome_cliente: string
          updated_at?: string
        }
        Update: {
          ativo?: boolean
          cnpj?: string | null
          created_at?: string
          endereco?: string | null
          grupo?: string | null
          horario_fim?: string | null
          horario_inicio?: string
          id?: string
          motorista?: string | null
          nome_cliente?: string
          updated_at?: string
        }
        Relationships: []
      }
      clientes_indicados: {
        Row: {
          cliente_email: string | null
          cliente_id: string
          cliente_nome: string | null
          comissao_gerada: number | null
          consumo_total: number | null
          data_associacao: string
          id: string
          parceiro_id: string
          status: string | null
          ultima_atividade: string | null
        }
        Insert: {
          cliente_email?: string | null
          cliente_id: string
          cliente_nome?: string | null
          comissao_gerada?: number | null
          consumo_total?: number | null
          data_associacao?: string
          id?: string
          parceiro_id: string
          status?: string | null
          ultima_atividade?: string | null
        }
        Update: {
          cliente_email?: string | null
          cliente_id?: string
          cliente_nome?: string | null
          comissao_gerada?: number | null
          consumo_total?: number | null
          data_associacao?: string
          id?: string
          parceiro_id?: string
          status?: string | null
          ultima_atividade?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "clientes_indicados_parceiro_id_fkey"
            columns: ["parceiro_id"]
            isOneToOne: false
            referencedRelation: "parceiros"
            referencedColumns: ["id"]
          },
        ]
      }
      coletas_confirmadas: {
        Row: {
          coluna: string | null
          confirmado_em: string
          confirmado_por: string | null
          data_coleta: string
          id: string
          nome_cliente: string
        }
        Insert: {
          coluna?: string | null
          confirmado_em?: string
          confirmado_por?: string | null
          data_coleta?: string
          id?: string
          nome_cliente: string
        }
        Update: {
          coluna?: string | null
          confirmado_em?: string
          confirmado_por?: string | null
          data_coleta?: string
          id?: string
          nome_cliente?: string
        }
        Relationships: []
      }
      comissoes_conecta: {
        Row: {
          cliente_id: string
          codigo_objeto: string | null
          comissao_calculada: number
          created_at: string
          etiqueta_id: string | null
          id: string
          margem_liquida: number
          mes_referencia: string | null
          parceiro_id: string
          percentual_comissao: number | null
          status: string | null
          valor_custo_frete: number
          valor_total_frete: number
        }
        Insert: {
          cliente_id: string
          codigo_objeto?: string | null
          comissao_calculada: number
          created_at?: string
          etiqueta_id?: string | null
          id?: string
          margem_liquida: number
          mes_referencia?: string | null
          parceiro_id: string
          percentual_comissao?: number | null
          status?: string | null
          valor_custo_frete: number
          valor_total_frete: number
        }
        Update: {
          cliente_id?: string
          codigo_objeto?: string | null
          comissao_calculada?: number
          created_at?: string
          etiqueta_id?: string | null
          id?: string
          margem_liquida?: number
          mes_referencia?: string | null
          parceiro_id?: string
          percentual_comissao?: number | null
          status?: string | null
          valor_custo_frete?: number
          valor_total_frete?: number
        }
        Relationships: [
          {
            foreignKeyName: "comissoes_conecta_parceiro_id_fkey"
            columns: ["parceiro_id"]
            isOneToOne: false
            referencedRelation: "parceiros"
            referencedColumns: ["id"]
          },
        ]
      }
      contador_cadastros: {
        Row: {
          ativo: boolean
          contador: number
          created_at: string
          id: string
          limite: number
          tipo: string
          updated_at: string
          valor_premio: number
        }
        Insert: {
          ativo?: boolean
          contador?: number
          created_at?: string
          id?: string
          limite?: number
          tipo?: string
          updated_at?: string
          valor_premio?: number
        }
        Update: {
          ativo?: boolean
          contador?: number
          created_at?: string
          id?: string
          limite?: number
          tipo?: string
          updated_at?: string
          valor_premio?: number
        }
        Relationships: []
      }
      emissoes_em_atraso: {
        Row: {
          cliente_id: string | null
          codigo_objeto: string
          data_previsao_entrega: string | null
          destinatario_nome: string | null
          detectado_em: string
          emissao_id: string
          id: string
          remetente_nome: string | null
          servico: string | null
        }
        Insert: {
          cliente_id?: string | null
          codigo_objeto: string
          data_previsao_entrega?: string | null
          destinatario_nome?: string | null
          detectado_em?: string
          emissao_id: string
          id?: string
          remetente_nome?: string | null
          servico?: string | null
        }
        Update: {
          cliente_id?: string | null
          codigo_objeto?: string
          data_previsao_entrega?: string | null
          destinatario_nome?: string | null
          detectado_em?: string
          emissao_id?: string
          id?: string
          remetente_nome?: string | null
          servico?: string | null
        }
        Relationships: []
      }
      emissoes_externas: {
        Row: {
          cliente_id: string
          codigo_objeto: string
          contrato: string | null
          created_at: string
          destinatario_bairro: string | null
          destinatario_cep: string | null
          destinatario_cidade: string | null
          destinatario_logradouro: string | null
          destinatario_nome: string
          destinatario_numero: string | null
          destinatario_uf: string | null
          id: string
          observacao: string | null
          origem: string | null
          remetente_id: string | null
          servico: string | null
          status: string | null
          updated_at: string
          valor_custo: number
          valor_venda: number
        }
        Insert: {
          cliente_id: string
          codigo_objeto: string
          contrato?: string | null
          created_at?: string
          destinatario_bairro?: string | null
          destinatario_cep?: string | null
          destinatario_cidade?: string | null
          destinatario_logradouro?: string | null
          destinatario_nome: string
          destinatario_numero?: string | null
          destinatario_uf?: string | null
          id?: string
          observacao?: string | null
          origem?: string | null
          remetente_id?: string | null
          servico?: string | null
          status?: string | null
          updated_at?: string
          valor_custo?: number
          valor_venda?: number
        }
        Update: {
          cliente_id?: string
          codigo_objeto?: string
          contrato?: string | null
          created_at?: string
          destinatario_bairro?: string | null
          destinatario_cep?: string | null
          destinatario_cidade?: string | null
          destinatario_logradouro?: string | null
          destinatario_nome?: string
          destinatario_numero?: string | null
          destinatario_uf?: string | null
          id?: string
          observacao?: string | null
          origem?: string | null
          remetente_id?: string | null
          servico?: string | null
          status?: string | null
          updated_at?: string
          valor_custo?: number
          valor_venda?: number
        }
        Relationships: [
          {
            foreignKeyName: "emissoes_externas_remetente_id_fkey"
            columns: ["remetente_id"]
            isOneToOne: false
            referencedRelation: "remetentes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "emissoes_externas_remetente_id_fkey"
            columns: ["remetente_id"]
            isOneToOne: false
            referencedRelation: "remetentes_masked"
            referencedColumns: ["id"]
          },
        ]
      }
      emissoes_marketplace: {
        Row: {
          altura: number | null
          cep_destino: string | null
          cep_origem: string | null
          chave_nfe: string | null
          cliente_id: string
          cobrada: boolean
          codigo_objeto: string | null
          codigo_servico: string | null
          comprimento: number | null
          created_at: string
          data_entrega: string | null
          data_postagem: string | null
          data_previsao_entrega: string | null
          destinatario_bairro: string | null
          destinatario_celular: string | null
          destinatario_cep: string | null
          destinatario_cidade: string | null
          destinatario_complemento: string | null
          destinatario_cpf_cnpj: string | null
          destinatario_logradouro: string | null
          destinatario_nome: string | null
          destinatario_numero: string | null
          destinatario_uf: string | null
          fonte_status: string | null
          formato_codigo: string | null
          historico_rastreio: Json | null
          id: string
          largura: number | null
          nome_servico: string | null
          notificou_aguardando_retirada: boolean
          notificou_atraso: boolean
          notificou_avaliacao: boolean
          notificou_entregue: boolean
          notificou_etiqueta_criada: boolean
          notificou_postado: boolean
          notificou_saiu_entrega: boolean
          numero_nota_fiscal: string | null
          observacao: string | null
          payload_request: Json | null
          payload_response: Json | null
          pdf_armazenado_em: string | null
          pdf_base64: string | null
          pdf_nome: string | null
          peso: number | null
          prazo: number | null
          remetente_cpf_cnpj: string | null
          remetente_id: string | null
          remetente_nome: string | null
          status: string
          status_rastreio: string | null
          transportadora: string | null
          ultimo_evento_em: string | null
          ultimo_rastreio_em: string | null
          updated_at: string
          uuid_marketplace: string
          valor_custo: number | null
          valor_declarado: number | null
          valor_nota_fiscal: number | null
          valor_original: number | null
          valor_total: number | null
        }
        Insert: {
          altura?: number | null
          cep_destino?: string | null
          cep_origem?: string | null
          chave_nfe?: string | null
          cliente_id: string
          cobrada?: boolean
          codigo_objeto?: string | null
          codigo_servico?: string | null
          comprimento?: number | null
          created_at?: string
          data_entrega?: string | null
          data_postagem?: string | null
          data_previsao_entrega?: string | null
          destinatario_bairro?: string | null
          destinatario_celular?: string | null
          destinatario_cep?: string | null
          destinatario_cidade?: string | null
          destinatario_complemento?: string | null
          destinatario_cpf_cnpj?: string | null
          destinatario_logradouro?: string | null
          destinatario_nome?: string | null
          destinatario_numero?: string | null
          destinatario_uf?: string | null
          fonte_status?: string | null
          formato_codigo?: string | null
          historico_rastreio?: Json | null
          id?: string
          largura?: number | null
          nome_servico?: string | null
          notificou_aguardando_retirada?: boolean
          notificou_atraso?: boolean
          notificou_avaliacao?: boolean
          notificou_entregue?: boolean
          notificou_etiqueta_criada?: boolean
          notificou_postado?: boolean
          notificou_saiu_entrega?: boolean
          numero_nota_fiscal?: string | null
          observacao?: string | null
          payload_request?: Json | null
          payload_response?: Json | null
          pdf_armazenado_em?: string | null
          pdf_base64?: string | null
          pdf_nome?: string | null
          peso?: number | null
          prazo?: number | null
          remetente_cpf_cnpj?: string | null
          remetente_id?: string | null
          remetente_nome?: string | null
          status?: string
          status_rastreio?: string | null
          transportadora?: string | null
          ultimo_evento_em?: string | null
          ultimo_rastreio_em?: string | null
          updated_at?: string
          uuid_marketplace: string
          valor_custo?: number | null
          valor_declarado?: number | null
          valor_nota_fiscal?: number | null
          valor_original?: number | null
          valor_total?: number | null
        }
        Update: {
          altura?: number | null
          cep_destino?: string | null
          cep_origem?: string | null
          chave_nfe?: string | null
          cliente_id?: string
          cobrada?: boolean
          codigo_objeto?: string | null
          codigo_servico?: string | null
          comprimento?: number | null
          created_at?: string
          data_entrega?: string | null
          data_postagem?: string | null
          data_previsao_entrega?: string | null
          destinatario_bairro?: string | null
          destinatario_celular?: string | null
          destinatario_cep?: string | null
          destinatario_cidade?: string | null
          destinatario_complemento?: string | null
          destinatario_cpf_cnpj?: string | null
          destinatario_logradouro?: string | null
          destinatario_nome?: string | null
          destinatario_numero?: string | null
          destinatario_uf?: string | null
          fonte_status?: string | null
          formato_codigo?: string | null
          historico_rastreio?: Json | null
          id?: string
          largura?: number | null
          nome_servico?: string | null
          notificou_aguardando_retirada?: boolean
          notificou_atraso?: boolean
          notificou_avaliacao?: boolean
          notificou_entregue?: boolean
          notificou_etiqueta_criada?: boolean
          notificou_postado?: boolean
          notificou_saiu_entrega?: boolean
          numero_nota_fiscal?: string | null
          observacao?: string | null
          payload_request?: Json | null
          payload_response?: Json | null
          pdf_armazenado_em?: string | null
          pdf_base64?: string | null
          pdf_nome?: string | null
          peso?: number | null
          prazo?: number | null
          remetente_cpf_cnpj?: string | null
          remetente_id?: string | null
          remetente_nome?: string | null
          status?: string
          status_rastreio?: string | null
          transportadora?: string | null
          ultimo_evento_em?: string | null
          ultimo_rastreio_em?: string | null
          updated_at?: string
          uuid_marketplace?: string
          valor_custo?: number | null
          valor_declarado?: number | null
          valor_nota_fiscal?: number | null
          valor_original?: number | null
          valor_total?: number | null
        }
        Relationships: []
      }
      etiquetas_pendentes_correcao: {
        Row: {
          altura: number | null
          atualizado_em: string | null
          cliente_id: string
          comprimento: number | null
          criado_em: string | null
          destinatario_bairro: string | null
          destinatario_celular: string | null
          destinatario_cep: string
          destinatario_cidade: string | null
          destinatario_complemento: string | null
          destinatario_cpf_cnpj: string | null
          destinatario_estado: string | null
          destinatario_logradouro: string | null
          destinatario_nome: string
          destinatario_numero: string | null
          id: string
          largura: number | null
          linha_original: number | null
          motivo_erro: string
          observacao: string | null
          peso: number | null
          remetente_cpf_cnpj: string
          remetente_nome: string | null
          servico_frete: string | null
          tentativas_correcao: number | null
          valor_declarado: number | null
          valor_frete: number | null
        }
        Insert: {
          altura?: number | null
          atualizado_em?: string | null
          cliente_id: string
          comprimento?: number | null
          criado_em?: string | null
          destinatario_bairro?: string | null
          destinatario_celular?: string | null
          destinatario_cep: string
          destinatario_cidade?: string | null
          destinatario_complemento?: string | null
          destinatario_cpf_cnpj?: string | null
          destinatario_estado?: string | null
          destinatario_logradouro?: string | null
          destinatario_nome: string
          destinatario_numero?: string | null
          id?: string
          largura?: number | null
          linha_original?: number | null
          motivo_erro: string
          observacao?: string | null
          peso?: number | null
          remetente_cpf_cnpj: string
          remetente_nome?: string | null
          servico_frete?: string | null
          tentativas_correcao?: number | null
          valor_declarado?: number | null
          valor_frete?: number | null
        }
        Update: {
          altura?: number | null
          atualizado_em?: string | null
          cliente_id?: string
          comprimento?: number | null
          criado_em?: string | null
          destinatario_bairro?: string | null
          destinatario_celular?: string | null
          destinatario_cep?: string
          destinatario_cidade?: string | null
          destinatario_complemento?: string | null
          destinatario_cpf_cnpj?: string | null
          destinatario_estado?: string | null
          destinatario_logradouro?: string | null
          destinatario_nome?: string
          destinatario_numero?: string | null
          id?: string
          largura?: number | null
          linha_original?: number | null
          motivo_erro?: string
          observacao?: string | null
          peso?: number | null
          remetente_cpf_cnpj?: string
          remetente_nome?: string | null
          servico_frete?: string | null
          tentativas_correcao?: number | null
          valor_declarado?: number | null
          valor_frete?: number | null
        }
        Relationships: []
      }
      faturas_override: {
        Row: {
          created_at: string
          fatura_id: string
          id: string
          observacao: string | null
          updated_at: string
          valor_custo: number | null
          valor_lucro: number | null
          valor_venda: number | null
        }
        Insert: {
          created_at?: string
          fatura_id: string
          id?: string
          observacao?: string | null
          updated_at?: string
          valor_custo?: number | null
          valor_lucro?: number | null
          valor_venda?: number | null
        }
        Update: {
          created_at?: string
          fatura_id?: string
          id?: string
          observacao?: string | null
          updated_at?: string
          valor_custo?: number | null
          valor_lucro?: number | null
          valor_venda?: number | null
        }
        Relationships: []
      }
      fechamentos_fatura: {
        Row: {
          boleto_id: string | null
          boleto_pdf: string | null
          codigo_fatura: string
          cpf_cnpj: string | null
          created_at: string
          data_pagamento: string | null
          fatura_id: string
          fatura_pdf: string | null
          id: string
          nome_cliente: string
          nosso_numero: string | null
          pdf_url: string | null
          status_pagamento: string | null
          subfatura_id: string | null
          valor_pago: number | null
        }
        Insert: {
          boleto_id?: string | null
          boleto_pdf?: string | null
          codigo_fatura: string
          cpf_cnpj?: string | null
          created_at?: string
          data_pagamento?: string | null
          fatura_id: string
          fatura_pdf?: string | null
          id?: string
          nome_cliente: string
          nosso_numero?: string | null
          pdf_url?: string | null
          status_pagamento?: string | null
          subfatura_id?: string | null
          valor_pago?: number | null
        }
        Update: {
          boleto_id?: string | null
          boleto_pdf?: string | null
          codigo_fatura?: string
          cpf_cnpj?: string | null
          created_at?: string
          data_pagamento?: string | null
          fatura_id?: string
          fatura_pdf?: string | null
          id?: string
          nome_cliente?: string
          nosso_numero?: string | null
          pdf_url?: string | null
          status_pagamento?: string | null
          subfatura_id?: string | null
          valor_pago?: number | null
        }
        Relationships: []
      }
      grupo_regras_clientes: {
        Row: {
          cliente_id: string
          created_at: string
          data_primeira_emissao: string | null
          grupo_id: string
          id: string
          primeira_etiqueta_emitida: boolean
        }
        Insert: {
          cliente_id: string
          created_at?: string
          data_primeira_emissao?: string | null
          grupo_id: string
          id?: string
          primeira_etiqueta_emitida?: boolean
        }
        Update: {
          cliente_id?: string
          created_at?: string
          data_primeira_emissao?: string | null
          grupo_id?: string
          id?: string
          primeira_etiqueta_emitida?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "grupo_regras_clientes_grupo_id_fkey"
            columns: ["grupo_id"]
            isOneToOne: false
            referencedRelation: "grupos_regras_precificacao"
            referencedColumns: ["id"]
          },
        ]
      }
      grupos_regras_precificacao: {
        Row: {
          aplicar_em_simulacao: boolean
          ativo: boolean
          created_at: string
          id: string
          multiplicador_primeira_etiqueta: number
          nome: string
          percentual_plano_pos_primeira: number
          updated_at: string
        }
        Insert: {
          aplicar_em_simulacao?: boolean
          ativo?: boolean
          created_at?: string
          id?: string
          multiplicador_primeira_etiqueta?: number
          nome: string
          percentual_plano_pos_primeira?: number
          updated_at?: string
        }
        Update: {
          aplicar_em_simulacao?: boolean
          ativo?: boolean
          created_at?: string
          id?: string
          multiplicador_primeira_etiqueta?: number
          nome?: string
          percentual_plano_pos_primeira?: number
          updated_at?: string
        }
        Relationships: []
      }
      integracoes: {
        Row: {
          ativo: boolean | null
          atualizado_em: string
          cliente_id: string
          credenciais: Json
          credenciais_encrypted: string | null
          criado_em: string
          id: string
          plataforma: string
          remetente_id: string | null
          store_id: string | null
          webhook_url: string | null
        }
        Insert: {
          ativo?: boolean | null
          atualizado_em?: string
          cliente_id: string
          credenciais: Json
          credenciais_encrypted?: string | null
          criado_em?: string
          id?: string
          plataforma: string
          remetente_id?: string | null
          store_id?: string | null
          webhook_url?: string | null
        }
        Update: {
          ativo?: boolean | null
          atualizado_em?: string
          cliente_id?: string
          credenciais?: Json
          credenciais_encrypted?: string | null
          criado_em?: string
          id?: string
          plataforma?: string
          remetente_id?: string | null
          store_id?: string | null
          webhook_url?: string | null
        }
        Relationships: []
      }
      logs_acesso: {
        Row: {
          action: string
          cliente_id: string
          created_at: string
          id: string
          ip_address: string | null
          user_agent: string | null
          user_email: string | null
          user_name: string | null
        }
        Insert: {
          action?: string
          cliente_id: string
          created_at?: string
          id?: string
          ip_address?: string | null
          user_agent?: string | null
          user_email?: string | null
          user_name?: string | null
        }
        Update: {
          action?: string
          cliente_id?: string
          created_at?: string
          id?: string
          ip_address?: string | null
          user_agent?: string | null
          user_email?: string | null
          user_name?: string | null
        }
        Relationships: []
      }
      notificacoes_aguardando_retirada: {
        Row: {
          codigo_objeto: string
          created_at: string
          destinatario_celular: string | null
          destinatario_nome: string | null
          id: string
          notificado_em: string
          remetente_nome: string | null
          webhook_response: string | null
        }
        Insert: {
          codigo_objeto: string
          created_at?: string
          destinatario_celular?: string | null
          destinatario_nome?: string | null
          id?: string
          notificado_em?: string
          remetente_nome?: string | null
          webhook_response?: string | null
        }
        Update: {
          codigo_objeto?: string
          created_at?: string
          destinatario_celular?: string | null
          destinatario_nome?: string | null
          id?: string
          notificado_em?: string
          remetente_nome?: string | null
          webhook_response?: string | null
        }
        Relationships: []
      }
      pagamentos_parceiros: {
        Row: {
          comprovante_url: string | null
          created_at: string
          data_pagamento: string | null
          id: string
          mes_referencia: string
          observacao: string | null
          parceiro_id: string
          status: string | null
          valor_pago: number
        }
        Insert: {
          comprovante_url?: string | null
          created_at?: string
          data_pagamento?: string | null
          id?: string
          mes_referencia: string
          observacao?: string | null
          parceiro_id: string
          status?: string | null
          valor_pago: number
        }
        Update: {
          comprovante_url?: string | null
          created_at?: string
          data_pagamento?: string | null
          id?: string
          mes_referencia?: string
          observacao?: string | null
          parceiro_id?: string
          status?: string | null
          valor_pago?: number
        }
        Relationships: [
          {
            foreignKeyName: "pagamentos_parceiros_parceiro_id_fkey"
            columns: ["parceiro_id"]
            isOneToOne: false
            referencedRelation: "parceiros"
            referencedColumns: ["id"]
          },
        ]
      }
      painel_coleta_externo: {
        Row: {
          codigo_objeto: string
          created_at: string
          data_emissao: string
          destinatario_nome: string | null
          expires_at: string
          id: string
          metadata: Json | null
          origem: string
          remetente_nome: string
          servico: string | null
          updated_at: string
        }
        Insert: {
          codigo_objeto: string
          created_at?: string
          data_emissao?: string
          destinatario_nome?: string | null
          expires_at?: string
          id?: string
          metadata?: Json | null
          origem?: string
          remetente_nome: string
          servico?: string | null
          updated_at?: string
        }
        Update: {
          codigo_objeto?: string
          created_at?: string
          data_emissao?: string
          destinatario_nome?: string | null
          expires_at?: string
          id?: string
          metadata?: Json | null
          origem?: string
          remetente_nome?: string
          servico?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      parceiros: {
        Row: {
          agencia: string | null
          banco: string | null
          chave_pix: string | null
          codigo_parceiro: string
          conta: string | null
          cpf_cnpj: string
          created_at: string
          email: string
          id: string
          link_indicacao: string
          nome: string
          senha_hash: string
          status: Database["public"]["Enums"]["parceiro_status"]
          telefone: string
          total_clientes_ativos: number | null
          total_comissao_acumulada: number | null
          updated_at: string
        }
        Insert: {
          agencia?: string | null
          banco?: string | null
          chave_pix?: string | null
          codigo_parceiro: string
          conta?: string | null
          cpf_cnpj: string
          created_at?: string
          email: string
          id?: string
          link_indicacao: string
          nome: string
          senha_hash: string
          status?: Database["public"]["Enums"]["parceiro_status"]
          telefone: string
          total_clientes_ativos?: number | null
          total_comissao_acumulada?: number | null
          updated_at?: string
        }
        Update: {
          agencia?: string | null
          banco?: string | null
          chave_pix?: string | null
          codigo_parceiro?: string
          conta?: string | null
          cpf_cnpj?: string
          created_at?: string
          email?: string
          id?: string
          link_indicacao?: string
          nome?: string
          senha_hash?: string
          status?: Database["public"]["Enums"]["parceiro_status"]
          telefone?: string
          total_clientes_ativos?: number | null
          total_comissao_acumulada?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      pedidos_importados: {
        Row: {
          atualizado_em: string
          cliente_id: string
          codigo_rastreio: string | null
          criado_em: string
          dados_originais: Json | null
          destinatario_bairro: string | null
          destinatario_cep: string
          destinatario_cidade: string | null
          destinatario_complemento: string | null
          destinatario_cpf_cnpj: string | null
          destinatario_email: string | null
          destinatario_estado: string | null
          destinatario_logradouro: string | null
          destinatario_nome: string
          destinatario_numero: string | null
          destinatario_telefone: string | null
          emissao_id: string | null
          erro_processamento: string | null
          externo_id: string
          id: string
          integracao_id: string | null
          itens: Json | null
          numero_pedido: string
          peso_total: number | null
          plataforma: string
          processado_em: string | null
          remetente_id: string | null
          servico_frete: string | null
          status: string
          valor_frete: number | null
          valor_total: number | null
        }
        Insert: {
          atualizado_em?: string
          cliente_id: string
          codigo_rastreio?: string | null
          criado_em?: string
          dados_originais?: Json | null
          destinatario_bairro?: string | null
          destinatario_cep: string
          destinatario_cidade?: string | null
          destinatario_complemento?: string | null
          destinatario_cpf_cnpj?: string | null
          destinatario_email?: string | null
          destinatario_estado?: string | null
          destinatario_logradouro?: string | null
          destinatario_nome: string
          destinatario_numero?: string | null
          destinatario_telefone?: string | null
          emissao_id?: string | null
          erro_processamento?: string | null
          externo_id: string
          id?: string
          integracao_id?: string | null
          itens?: Json | null
          numero_pedido: string
          peso_total?: number | null
          plataforma?: string
          processado_em?: string | null
          remetente_id?: string | null
          servico_frete?: string | null
          status?: string
          valor_frete?: number | null
          valor_total?: number | null
        }
        Update: {
          atualizado_em?: string
          cliente_id?: string
          codigo_rastreio?: string | null
          criado_em?: string
          dados_originais?: Json | null
          destinatario_bairro?: string | null
          destinatario_cep?: string
          destinatario_cidade?: string | null
          destinatario_complemento?: string | null
          destinatario_cpf_cnpj?: string | null
          destinatario_email?: string | null
          destinatario_estado?: string | null
          destinatario_logradouro?: string | null
          destinatario_nome?: string
          destinatario_numero?: string | null
          destinatario_telefone?: string | null
          emissao_id?: string | null
          erro_processamento?: string | null
          externo_id?: string
          id?: string
          integracao_id?: string | null
          itens?: Json | null
          numero_pedido?: string
          peso_total?: number | null
          plataforma?: string
          processado_em?: string | null
          remetente_id?: string | null
          servico_frete?: string | null
          status?: string
          valor_frete?: number | null
          valor_total?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "pedidos_importados_integracao_id_fkey"
            columns: ["integracao_id"]
            isOneToOne: false
            referencedRelation: "integracoes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pedidos_importados_integracao_id_fkey"
            columns: ["integracao_id"]
            isOneToOne: false
            referencedRelation: "integracoes_safe"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pedidos_importados_remetente_id_fkey"
            columns: ["remetente_id"]
            isOneToOne: false
            referencedRelation: "remetentes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "pedidos_importados_remetente_id_fkey"
            columns: ["remetente_id"]
            isOneToOne: false
            referencedRelation: "remetentes_masked"
            referencedColumns: ["id"]
          },
        ]
      }
      recargas_pix: {
        Row: {
          cliente_id: string
          data_criacao: string
          data_expiracao: string | null
          data_pagamento: string | null
          id: string
          pix_copia_cola: string | null
          qr_code: string | null
          qr_code_image: string | null
          status: string
          txid: string
          updated_at: string | null
          valor: number
        }
        Insert: {
          cliente_id: string
          data_criacao?: string
          data_expiracao?: string | null
          data_pagamento?: string | null
          id?: string
          pix_copia_cola?: string | null
          qr_code?: string | null
          qr_code_image?: string | null
          status?: string
          txid: string
          updated_at?: string | null
          valor: number
        }
        Update: {
          cliente_id?: string
          data_criacao?: string
          data_expiracao?: string | null
          data_pagamento?: string | null
          id?: string
          pix_copia_cola?: string | null
          qr_code?: string | null
          qr_code_image?: string | null
          status?: string
          txid?: string
          updated_at?: string | null
          valor?: number
        }
        Relationships: []
      }
      remetentes: {
        Row: {
          atualizado_em: string | null
          bairro: string | null
          celular: string | null
          cep: string | null
          cliente_id: string
          complemento: string | null
          cpf_cnpj: string
          cpf_cnpj_encrypted: string | null
          criado_em: string | null
          documento_estrangeiro: string | null
          email: string | null
          id: string
          localidade: string | null
          logradouro: string | null
          nome: string
          numero: string | null
          sincronizado_em: string | null
          telefone: string | null
          uf: string | null
        }
        Insert: {
          atualizado_em?: string | null
          bairro?: string | null
          celular?: string | null
          cep?: string | null
          cliente_id: string
          complemento?: string | null
          cpf_cnpj: string
          cpf_cnpj_encrypted?: string | null
          criado_em?: string | null
          documento_estrangeiro?: string | null
          email?: string | null
          id: string
          localidade?: string | null
          logradouro?: string | null
          nome: string
          numero?: string | null
          sincronizado_em?: string | null
          telefone?: string | null
          uf?: string | null
        }
        Update: {
          atualizado_em?: string | null
          bairro?: string | null
          celular?: string | null
          cep?: string | null
          cliente_id?: string
          complemento?: string | null
          cpf_cnpj?: string
          cpf_cnpj_encrypted?: string | null
          criado_em?: string | null
          documento_estrangeiro?: string | null
          email?: string | null
          id?: string
          localidade?: string | null
          logradouro?: string | null
          nome?: string
          numero?: string | null
          sincronizado_em?: string | null
          telefone?: string | null
          uf?: string | null
        }
        Relationships: []
      }
      sessoes_ativas: {
        Row: {
          cliente_id: string
          created_at: string
          id: string
          is_online: boolean | null
          last_seen: string
          user_email: string | null
          user_name: string | null
        }
        Insert: {
          cliente_id: string
          created_at?: string
          id?: string
          is_online?: boolean | null
          last_seen?: string
          user_email?: string | null
          user_name?: string | null
        }
        Update: {
          cliente_id?: string
          created_at?: string
          id?: string
          is_online?: boolean | null
          last_seen?: string
          user_email?: string | null
          user_name?: string | null
        }
        Relationships: []
      }
      transacoes_credito: {
        Row: {
          blocked_until: string | null
          cliente_id: string
          cobrada: boolean | null
          created_at: string | null
          descricao: string | null
          emissao_id: string | null
          id: string
          liberado_em: string | null
          referencia_externa: string | null
          status: string | null
          tipo: string
          updated_at: string | null
          valor: number
        }
        Insert: {
          blocked_until?: string | null
          cliente_id: string
          cobrada?: boolean | null
          created_at?: string | null
          descricao?: string | null
          emissao_id?: string | null
          id?: string
          liberado_em?: string | null
          referencia_externa?: string | null
          status?: string | null
          tipo: string
          updated_at?: string | null
          valor: number
        }
        Update: {
          blocked_until?: string | null
          cliente_id?: string
          cobrada?: boolean | null
          created_at?: string | null
          descricao?: string | null
          emissao_id?: string | null
          id?: string
          liberado_em?: string | null
          referencia_externa?: string | null
          status?: string | null
          tipo?: string
          updated_at?: string | null
          valor?: number
        }
        Relationships: []
      }
      user_avatars: {
        Row: {
          avatar_url: string | null
          cliente_id: string
          created_at: string | null
          id: string
          updated_at: string | null
        }
        Insert: {
          avatar_url?: string | null
          cliente_id: string
          created_at?: string | null
          id?: string
          updated_at?: string | null
        }
        Update: {
          avatar_url?: string | null
          cliente_id?: string
          created_at?: string | null
          id?: string
          updated_at?: string | null
        }
        Relationships: []
      }
      whatsapp_channels: {
        Row: {
          access_key: string
          ai_agent: string
          ai_enabled: boolean
          bird_workspace_id: string | null
          channel_id: string
          created_at: string
          id: string
          is_default: boolean
          name: string
          phone_number: string
          updated_at: string
        }
        Insert: {
          access_key: string
          ai_agent?: string
          ai_enabled?: boolean
          bird_workspace_id?: string | null
          channel_id: string
          created_at?: string
          id?: string
          is_default?: boolean
          name: string
          phone_number: string
          updated_at?: string
        }
        Update: {
          access_key?: string
          ai_agent?: string
          ai_enabled?: boolean
          bird_workspace_id?: string | null
          channel_id?: string
          created_at?: string
          id?: string
          is_default?: boolean
          name?: string
          phone_number?: string
          updated_at?: string
        }
        Relationships: []
      }
      whatsapp_conversations: {
        Row: {
          active_agent: string | null
          ai_enabled: boolean
          cliente_id: string | null
          contact_avatar_url: string | null
          contact_name: string | null
          contact_phone: string
          created_at: string
          id: string
          last_message_at: string | null
          last_message_preview: string | null
          notes: string | null
          status: string
          tags: string[] | null
          unread_count: number
          updated_at: string
          whatsapp_channel_id: string | null
        }
        Insert: {
          active_agent?: string | null
          ai_enabled?: boolean
          cliente_id?: string | null
          contact_avatar_url?: string | null
          contact_name?: string | null
          contact_phone: string
          created_at?: string
          id?: string
          last_message_at?: string | null
          last_message_preview?: string | null
          notes?: string | null
          status?: string
          tags?: string[] | null
          unread_count?: number
          updated_at?: string
          whatsapp_channel_id?: string | null
        }
        Update: {
          active_agent?: string | null
          ai_enabled?: boolean
          cliente_id?: string | null
          contact_avatar_url?: string | null
          contact_name?: string | null
          contact_phone?: string
          created_at?: string
          id?: string
          last_message_at?: string | null
          last_message_preview?: string | null
          notes?: string | null
          status?: string
          tags?: string[] | null
          unread_count?: number
          updated_at?: string
          whatsapp_channel_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "whatsapp_conversations_whatsapp_channel_id_fkey"
            columns: ["whatsapp_channel_id"]
            isOneToOne: false
            referencedRelation: "whatsapp_channels"
            referencedColumns: ["id"]
          },
        ]
      }
      whatsapp_conversations_archive: {
        Row: {
          active_agent: string | null
          ai_enabled: boolean
          archived_at: string
          cliente_id: string | null
          contact_avatar_url: string | null
          contact_name: string | null
          contact_phone: string
          created_at: string
          id: string
          last_message_at: string | null
          last_message_preview: string | null
          notes: string | null
          status: string
          tags: string[] | null
          unread_count: number
          updated_at: string
          whatsapp_channel_id: string | null
        }
        Insert: {
          active_agent?: string | null
          ai_enabled?: boolean
          archived_at?: string
          cliente_id?: string | null
          contact_avatar_url?: string | null
          contact_name?: string | null
          contact_phone: string
          created_at?: string
          id?: string
          last_message_at?: string | null
          last_message_preview?: string | null
          notes?: string | null
          status?: string
          tags?: string[] | null
          unread_count?: number
          updated_at?: string
          whatsapp_channel_id?: string | null
        }
        Update: {
          active_agent?: string | null
          ai_enabled?: boolean
          archived_at?: string
          cliente_id?: string | null
          contact_avatar_url?: string | null
          contact_name?: string | null
          contact_phone?: string
          created_at?: string
          id?: string
          last_message_at?: string | null
          last_message_preview?: string | null
          notes?: string | null
          status?: string
          tags?: string[] | null
          unread_count?: number
          updated_at?: string
          whatsapp_channel_id?: string | null
        }
        Relationships: []
      }
      whatsapp_messages: {
        Row: {
          ai_generated: boolean
          content: string | null
          content_type: string
          conversation_id: string
          created_at: string
          direction: string
          id: string
          media_type: string | null
          media_url: string | null
          messagebird_id: string | null
          metadata: Json | null
          sent_by: string | null
          status: string
        }
        Insert: {
          ai_generated?: boolean
          content?: string | null
          content_type?: string
          conversation_id: string
          created_at?: string
          direction: string
          id?: string
          media_type?: string | null
          media_url?: string | null
          messagebird_id?: string | null
          metadata?: Json | null
          sent_by?: string | null
          status?: string
        }
        Update: {
          ai_generated?: boolean
          content?: string | null
          content_type?: string
          conversation_id?: string
          created_at?: string
          direction?: string
          id?: string
          media_type?: string | null
          media_url?: string | null
          messagebird_id?: string | null
          metadata?: Json | null
          sent_by?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "whatsapp_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "whatsapp_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      whatsapp_messages_archive: {
        Row: {
          ai_generated: boolean
          archived_at: string
          content: string | null
          content_type: string
          conversation_id: string
          created_at: string
          direction: string
          id: string
          media_type: string | null
          media_url: string | null
          messagebird_id: string | null
          metadata: Json | null
          sent_by: string | null
          status: string
        }
        Insert: {
          ai_generated?: boolean
          archived_at?: string
          content?: string | null
          content_type?: string
          conversation_id: string
          created_at?: string
          direction: string
          id?: string
          media_type?: string | null
          media_url?: string | null
          messagebird_id?: string | null
          metadata?: Json | null
          sent_by?: string | null
          status?: string
        }
        Update: {
          ai_generated?: boolean
          archived_at?: string
          content?: string | null
          content_type?: string
          conversation_id?: string
          created_at?: string
          direction?: string
          id?: string
          media_type?: string | null
          media_url?: string | null
          messagebird_id?: string | null
          metadata?: Json | null
          sent_by?: string | null
          status?: string
        }
        Relationships: []
      }
      whatsapp_notification_templates: {
        Row: {
          channel_id: string | null
          created_at: string
          id: string
          is_active: boolean
          send_delay_minutes: number
          template_body: string | null
          template_language: string
          template_name: string
          template_namespace: string | null
          trigger_description: string | null
          trigger_key: string
          trigger_label: string
          twilio_content_sid: string | null
          updated_at: string
          variables: Json
        }
        Insert: {
          channel_id?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          send_delay_minutes?: number
          template_body?: string | null
          template_language?: string
          template_name: string
          template_namespace?: string | null
          trigger_description?: string | null
          trigger_key: string
          trigger_label: string
          twilio_content_sid?: string | null
          updated_at?: string
          variables?: Json
        }
        Update: {
          channel_id?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          send_delay_minutes?: number
          template_body?: string | null
          template_language?: string
          template_name?: string
          template_namespace?: string | null
          trigger_description?: string | null
          trigger_key?: string
          trigger_label?: string
          twilio_content_sid?: string | null
          updated_at?: string
          variables?: Json
        }
        Relationships: [
          {
            foreignKeyName: "whatsapp_notification_templates_channel_id_fkey"
            columns: ["channel_id"]
            isOneToOne: false
            referencedRelation: "whatsapp_channels"
            referencedColumns: ["id"]
          },
        ]
      }
      whatsapp_phone_blocklist: {
        Row: {
          blocked_at: string | null
          blocked_by: string | null
          contact_name: string | null
          id: string
          is_active: boolean | null
          phone_number: string
          reason: string
        }
        Insert: {
          blocked_at?: string | null
          blocked_by?: string | null
          contact_name?: string | null
          id?: string
          is_active?: boolean | null
          phone_number: string
          reason?: string
        }
        Update: {
          blocked_at?: string | null
          blocked_by?: string | null
          contact_name?: string | null
          id?: string
          is_active?: boolean | null
          phone_number?: string
          reason?: string
        }
        Relationships: []
      }
      whatsapp_tickets: {
        Row: {
          category: string | null
          closed_at: string | null
          closed_by: string | null
          contact_name: string | null
          contact_phone: string
          conversation_id: string
          created_at: string
          description: string | null
          first_message_at: string | null
          id: string
          last_message_at: string | null
          message_count: number | null
          opened_at: string
          priority: string | null
          resolution: string | null
          sentiment: string | null
          status: string
          subject: string | null
          updated_at: string
        }
        Insert: {
          category?: string | null
          closed_at?: string | null
          closed_by?: string | null
          contact_name?: string | null
          contact_phone: string
          conversation_id: string
          created_at?: string
          description?: string | null
          first_message_at?: string | null
          id?: string
          last_message_at?: string | null
          message_count?: number | null
          opened_at?: string
          priority?: string | null
          resolution?: string | null
          sentiment?: string | null
          status?: string
          subject?: string | null
          updated_at?: string
        }
        Update: {
          category?: string | null
          closed_at?: string | null
          closed_by?: string | null
          contact_name?: string | null
          contact_phone?: string
          conversation_id?: string
          created_at?: string
          description?: string | null
          first_message_at?: string | null
          id?: string
          last_message_at?: string | null
          message_count?: number | null
          opened_at?: string
          priority?: string | null
          resolution?: string | null
          sentiment?: string | null
          status?: string
          subject?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "whatsapp_tickets_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "whatsapp_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      whatsapp_tickets_archive: {
        Row: {
          archived_at: string
          category: string | null
          closed_at: string | null
          closed_by: string | null
          contact_name: string | null
          contact_phone: string
          conversation_id: string
          created_at: string
          description: string | null
          first_message_at: string | null
          id: string
          last_message_at: string | null
          message_count: number | null
          opened_at: string
          priority: string | null
          resolution: string | null
          sentiment: string | null
          status: string
          subject: string | null
          updated_at: string
        }
        Insert: {
          archived_at?: string
          category?: string | null
          closed_at?: string | null
          closed_by?: string | null
          contact_name?: string | null
          contact_phone: string
          conversation_id: string
          created_at?: string
          description?: string | null
          first_message_at?: string | null
          id?: string
          last_message_at?: string | null
          message_count?: number | null
          opened_at?: string
          priority?: string | null
          resolution?: string | null
          sentiment?: string | null
          status?: string
          subject?: string | null
          updated_at?: string
        }
        Update: {
          archived_at?: string
          category?: string | null
          closed_at?: string | null
          closed_by?: string | null
          contact_name?: string | null
          contact_phone?: string
          conversation_id?: string
          created_at?: string
          description?: string | null
          first_message_at?: string | null
          id?: string
          last_message_at?: string | null
          message_count?: number | null
          opened_at?: string
          priority?: string | null
          resolution?: string | null
          sentiment?: string | null
          status?: string
          subject?: string | null
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      integracoes_safe: {
        Row: {
          ativo: boolean | null
          atualizado_em: string | null
          cliente_id: string | null
          credenciais_status: Json | null
          criado_em: string | null
          id: string | null
          plataforma: string | null
          remetente_id: string | null
          store_id: string | null
          webhook_url: string | null
        }
        Insert: {
          ativo?: boolean | null
          atualizado_em?: string | null
          cliente_id?: string | null
          credenciais_status?: never
          criado_em?: string | null
          id?: string | null
          plataforma?: string | null
          remetente_id?: string | null
          store_id?: string | null
          webhook_url?: string | null
        }
        Update: {
          ativo?: boolean | null
          atualizado_em?: string | null
          cliente_id?: string | null
          credenciais_status?: never
          criado_em?: string | null
          id?: string | null
          plataforma?: string | null
          remetente_id?: string | null
          store_id?: string | null
          webhook_url?: string | null
        }
        Relationships: []
      }
      remetentes_masked: {
        Row: {
          atualizado_em: string | null
          bairro: string | null
          celular: string | null
          cep: string | null
          cliente_id: string | null
          complemento: string | null
          cpf_cnpj_masked: string | null
          criado_em: string | null
          email: string | null
          id: string | null
          localidade: string | null
          logradouro: string | null
          nome: string | null
          numero: string | null
          sincronizado_em: string | null
          telefone: string | null
          tem_cpf_encrypted: boolean | null
          uf: string | null
        }
        Insert: {
          atualizado_em?: string | null
          bairro?: string | null
          celular?: string | null
          cep?: string | null
          cliente_id?: string | null
          complemento?: string | null
          cpf_cnpj_masked?: never
          criado_em?: string | null
          email?: string | null
          id?: string | null
          localidade?: string | null
          logradouro?: string | null
          nome?: string | null
          numero?: string | null
          sincronizado_em?: string | null
          telefone?: string | null
          tem_cpf_encrypted?: never
          uf?: string | null
        }
        Update: {
          atualizado_em?: string | null
          bairro?: string | null
          celular?: string | null
          cep?: string | null
          cliente_id?: string | null
          complemento?: string | null
          cpf_cnpj_masked?: never
          criado_em?: string | null
          email?: string | null
          id?: string | null
          localidade?: string | null
          logradouro?: string | null
          nome?: string | null
          numero?: string | null
          sincronizado_em?: string | null
          telefone?: string | null
          tem_cpf_encrypted?: never
          uf?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      atualizar_status_recarga: {
        Args: {
          p_data_pagamento?: string
          p_novo_status: string
          p_recarga_id: string
        }
        Returns: boolean
      }
      bloquear_credito_etiqueta: {
        Args: {
          p_cliente_id: string
          p_codigo_objeto?: string
          p_emissao_id: string
          p_valor: number
        }
        Returns: string
      }
      buscar_etiquetas_bloqueadas: {
        Args: never
        Returns: {
          blocked_until: string
          cliente_id: string
          descricao: string
          emissao_id: string
          valor: number
        }[]
      }
      buscar_resumo_transacoes: {
        Args: {
          p_cliente_id: string
          p_data_fim?: string
          p_data_inicio?: string
        }
        Returns: {
          created_at: string
          tipo: string
          valor: number
        }[]
      }
      buscar_transacoes_cliente: {
        Args: { p_cliente_id: string; p_limit?: number }
        Returns: {
          cliente_id: string
          cobrada: boolean
          created_at: string
          descricao: string
          emissao_id: string
          id: string
          tipo: string
          updated_at: string
          valor: number
        }[]
      }
      calcular_creditos_bloqueados: {
        Args: { p_cliente_id: string }
        Returns: number
      }
      calcular_creditos_consumidos: {
        Args: { p_cliente_id: string }
        Returns: number
      }
      calcular_saldo_cliente: {
        Args: { p_cliente_id: string }
        Returns: number
      }
      calcular_saldo_disponivel: {
        Args: { p_cliente_id: string }
        Returns: number
      }
      consumir_credito_bloqueado: {
        Args: { p_codigo_objeto?: string; p_emissao_id: string }
        Returns: boolean
      }
      consumir_creditos_etiqueta: {
        Args: { p_cliente_id: string; p_emissao_id: string; p_valor: number }
        Returns: boolean
      }
      decrypt_credentials: { Args: { encrypted_data: string }; Returns: Json }
      encrypt_credentials: { Args: { credentials: Json }; Returns: string }
      get_cliente_id_from_jwt: { Args: never; Returns: string }
      get_integracao_credenciais: {
        Args: { p_integracao_id: string }
        Returns: Json
      }
      get_integracao_credenciais_segura: {
        Args: { p_integracao_id: string }
        Returns: Json
      }
      get_integracoes_cliente: {
        Args: never
        Returns: {
          ativo: boolean | null
          atualizado_em: string | null
          cliente_id: string | null
          credenciais_status: Json | null
          criado_em: string | null
          id: string | null
          plataforma: string | null
          remetente_id: string | null
          store_id: string | null
          webhook_url: string | null
        }[]
        SetofOptions: {
          from: "*"
          to: "integracoes_safe"
          isOneToOne: false
          isSetofReturn: true
        }
      }
      get_parceiro_id_from_jwt: { Args: never; Returns: string }
      get_remetente_cpf_cnpj_seguro: {
        Args: { p_remetente_id: string }
        Returns: string
      }
      incrementar_contador_cadastro: { Args: never; Returns: number }
      is_admin_from_jwt: { Args: never; Returns: boolean }
      liberar_credito_bloqueado: {
        Args: { p_codigo_objeto?: string; p_emissao_id: string }
        Returns: boolean
      }
      mask_cpf_cnpj: { Args: { cpf_cnpj: string }; Returns: string }
      mask_sensitive_credenciais: { Args: { creds: Json }; Returns: Json }
      registrar_recarga: {
        Args: { p_cliente_id: string; p_descricao?: string; p_valor: number }
        Returns: string
      }
      update_integracao_credenciais: {
        Args: { p_credenciais: Json; p_integracao_id: string }
        Returns: boolean
      }
      update_integracao_credenciais_segura: {
        Args: { p_credenciais: Json; p_integracao_id: string }
        Returns: boolean
      }
      validar_codigo_parceiro: {
        Args: { p_codigo: string }
        Returns: {
          codigo_parceiro: string
          nome: string
          valido: boolean
        }[]
      }
      verificar_e_cobrar_etiqueta: {
        Args: {
          p_cliente_id: string
          p_emissao_id: string
          p_status_etiqueta: string
          p_valor: number
        }
        Returns: boolean
      }
      verificar_elegibilidade_premio: {
        Args: never
        Returns: {
          elegivel: boolean
          limite: number
          posicao: number
          valor: number
        }[]
      }
      verificar_saldo_suficiente: {
        Args: { p_cliente_id: string; p_valor: number }
        Returns: boolean
      }
    }
    Enums: {
      parceiro_status: "pendente" | "aprovado" | "suspenso" | "cancelado"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      parceiro_status: ["pendente", "aprovado", "suspenso", "cancelado"],
    },
  },
} as const
