package com.greenbasket.greenbasket.service;


import com.greenbasket.greenbasket.dto.BulkOrderDTO;
import com.greenbasket.greenbasket.model.BulkOrderEntity;

import java.util.List;

public interface BulkOrderService {
    BulkOrderEntity createBulkOrder(BulkOrderDTO orderDTO);
    List getAllOrders();
}