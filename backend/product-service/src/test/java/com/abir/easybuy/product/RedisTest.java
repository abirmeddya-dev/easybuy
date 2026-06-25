//package com.abir.easybuy.product;
//
//import static org.junit.jupiter.api.Assertions.assertEquals;
//
//import java.util.concurrent.TimeUnit;
//
//import org.junit.jupiter.api.Test;
//import org.springframework.beans.factory.annotation.Autowired;
//import org.springframework.boot.test.context.SpringBootTest;
//import org.springframework.boot.test.mock.mockito.MockBean;
//import org.springframework.data.redis.core.RedisTemplate;
//
//import com.abir.easybuy.product.service.ProductService;

//@SpringBootTest
//public class RedisTest {
//	
//	@Autowired
//	RedisTemplate<String, String> redisTemplate;
//	
//	@MockBean
//    private ProductService productService;
//	
//	@Test
//	public void testEmail() {
//		redisTemplate.opsForValue().set("email", "abir@test.com", 600, TimeUnit.SECONDS);
//		String email = redisTemplate.opsForValue().get("email");
//		System.out.println(email);
//		
//		assertEquals("abir@test.com", email);
//	}
//
//}
