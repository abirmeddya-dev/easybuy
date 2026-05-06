package com.abir.easybuy.chat.service;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpEntity;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

@Service
public class ChatServiceImpl implements ChatService {
	
	@Value("${openai.api.key}") 
    private String apiKey;

    private final RestTemplate restTemplate = new RestTemplate();
    
	public String chatWithBot(String userMessage) {

	    String url = "https://api.openai.com/v1/chat/completions";
	
	    // Headers
	    HttpHeaders headers = new HttpHeaders();
	    headers.setContentType(MediaType.APPLICATION_JSON);
	    headers.setBearerAuth(apiKey);
	
	    // Body
	    Map<String, Object> body = new HashMap<>();
	    body.put("model", "gpt-4o-mini");
	
	    List<Map<String, String>> messages = List.of(
	            Map.of("role", "system", "content", "You are Bulbul, a helpful e-commerce assistant."),
	            Map.of("role", "user", "content",userMessage)
	    );
	
	    body.put("messages", messages);
	
	    HttpEntity<Map<String, Object>> request =
	            new HttpEntity<>(body, headers);
	
	    // Call API
	    ResponseEntity<Map> response =
	            restTemplate.postForEntity(url, request, Map.class);
	
	    // Extract response safely
	    List<Map<String, Object>> choices =
	            (List<Map<String, Object>>) response.getBody().get("choices");
	
	    Map<String, Object> message =
	            (Map<String, Object>) choices.get(0).get("message");
	
	    return message.get("content").toString();
	}

}
