const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('help')
    .setDescription('Lista todos os comandos disponíveis'),
  
  async execute(interaction) {
    const embed = new EmbedBuilder()
      .setTitle('📚 Lista de Comandos')
      .addFields(
        { name: 'ℹ️ Informação', value: '`/ping` `/help`' },
        { name: '🎮 Interações', value: '`/joke`' }
      )
      .setColor('#0099ff');
    
    await interaction.reply({ embeds: [embed] });
  }
};