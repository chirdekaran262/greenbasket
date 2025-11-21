package com.greenbasket.greenbasket.service.serviceImpl;


import com.greenbasket.greenbasket.dto.BulkOrderDTO;
import com.greenbasket.greenbasket.model.BulkOrderEntity;
import com.greenbasket.greenbasket.repository.BulkOrderRepository;
import com.greenbasket.greenbasket.service.BulkOrderService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class BulkOrderServiceImpl implements BulkOrderService {

    private final BulkOrderRepository bulkOrderRepository;

    @Override
    public BulkOrderEntity createBulkOrder(BulkOrderDTO orderDTO) {
        BulkOrderEntity order = new BulkOrderEntity();
        order.setFullName(orderDTO.getFullName());
        order.setBusinessType(orderDTO.getBusinessType());
        order.setVegetables(orderDTO.getVegetables());
        order.setQuantity(orderDTO.getQuantity());
        order.setDeliveryArea(orderDTO.getDeliveryArea());
        order.setPhoneNumber(orderDTO.getPhoneNumber());
        order.setNotes(orderDTO.getNotes());

        return bulkOrderRepository.save(order);
    }

    @Override
    public List getAllOrders() {
        return bulkOrderRepository.findAll();
    }
}
