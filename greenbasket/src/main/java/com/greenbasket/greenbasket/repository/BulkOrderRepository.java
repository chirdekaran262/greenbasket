package com.greenbasket.greenbasket.repository;

import com.greenbasket.greenbasket.model.BulkOrderEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface BulkOrderRepository extends JpaRepository<BulkOrderEntity,Long> {
}