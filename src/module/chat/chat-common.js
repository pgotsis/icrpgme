export function _getBaseMessageData(actor = undefined, rolls = undefined) {
  return ChatMessage.applyMode({
    user: game.user.id,
    speaker: ChatMessage.getSpeaker({ actor }),
    rolls,
  });
}
