package com.abir.easybuy.chat.controller;

import java.util.Map;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.abir.easybuy.chat.service.ChatService;

@RestController
@RequestMapping("/chat")
public class ChatController {
	@Autowired
	ChatService chatService;
	
	@PostMapping()
	public String chatWithBot(@RequestBody Map<String, String> request) {
		String message = request.get("message");
		if (message == null || message.isBlank()) {
            return "Please provide a message";
        }
		return chatService.chatWithBot(message);
	}
}
