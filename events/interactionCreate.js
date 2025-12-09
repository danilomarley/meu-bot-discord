const { Events } = require('discord.js');

module.exports = {
  name: Events.InteractionCreate,
  async execute(interaction) {
    // Verificar se é um comando slash
    if (interaction.isChatInputCommand()) {
      const command = interaction.client.commands.get(interaction.commandName);

      if (!command) {
        console.error(`❌ Nenhum comando correspondente a ${interaction.commandName} foi encontrado.`);
        return;
      }

      try {
        await command.execute(interaction);
      } catch (error) {
        console.error(`❌ Erro ao executar o comando ${interaction.commandName}:`, error);
        
        const errorMessage = {
          content: '❌ Ocorreu um erro ao executar este comando!',
          ephemeral: true
        };

        if (interaction.replied || interaction.deferred) {
          await interaction.followUp(errorMessage);
        } else {
          await interaction.reply(errorMessage);
        }
      }
    }
    
    // Verificar se é um botão
    if (interaction.isButton()) {
      // Tratamento de botões de enquete
      if (interaction.customId.startsWith('poll_')) {
        const embed = interaction.message.embeds[0];
        const option = interaction.customId.split('_')[1]; // 'yes', 'no', 'neutral'
        
        // Criar resposta personalizada
        const emojiMap = {
          'yes': '✅',
          'no': '❌',
          'neutral': '🤷'
        };
        
        await interaction.reply({
          content: `${emojiMap[option]} Você votou na enquete!`,
          ephemeral: true
        });
      }
      return;
    }
    
    // Verificar se é um modal
    if (interaction.isModalSubmit()) {
      // Lógica para modais será implementada nos comandos específicos
      return;
    }
  }
};

