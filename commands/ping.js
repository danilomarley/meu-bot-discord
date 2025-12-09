const { SlashCommandBuilder, EmbedBuilder } = require('discord.js');

module.exports = {
  data: new SlashCommandBuilder()
    .setName('ping')
    .setDescription('Verifica a latência do bot'),
  
  async execute(interaction) {
    const sent = await interaction.reply({ 
      content: '🏓 Calculando ping...', 
      fetchReply: true 
    });
    
    const embed = new EmbedBuilder()
      .setTitle('🏓 Pong!')
      .addFields(
        { name: '⏱️ Latência da API', value: `${Math.round(interaction.client.ws.ping)}ms` },
        { name: '💬 Latência da Mensagem', value: `${sent.createdTimestamp - interaction.createdTimestamp}ms` }
      )
      .setColor('#0099ff');
    
    await interaction.editReply({ content: '', embeds: [embed] });
  }
};