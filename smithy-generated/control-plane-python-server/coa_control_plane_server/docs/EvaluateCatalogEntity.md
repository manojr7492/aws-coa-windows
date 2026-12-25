# EvaluateCatalogEntity

An entity a call names in `entity`.

## Properties

Name | Type | Description | Notes
------------ | ------------- | ------------- | -------------
**entity_id** | **str** | The entity&#39;s id. | 
**name** | **str** | The entity&#39;s name: the call&#39;s &#x60;entity&#x60;. | 
**dimensions** | **List[str]** | Dimensions (&#x60;dataset.field&#x60;) a member count of this entity may group by. | 
**identity** | **object** | How a member is identified, as stored: a SQL key on a dataset, or an IRI class. | [optional] 
**matching** | **object** | The entity&#39;s matching hints, as stored (its subject nouns), when it declares them. | [optional] 

## Example

```python
from coa_control_plane_server.models.evaluate_catalog_entity import EvaluateCatalogEntity

# TODO update the JSON string below
json = "{}"
# create an instance of EvaluateCatalogEntity from a JSON string
evaluate_catalog_entity_instance = EvaluateCatalogEntity.from_json(json)
# print the JSON string representation of the object
print(EvaluateCatalogEntity.to_json())

# convert the object into a dict
evaluate_catalog_entity_dict = evaluate_catalog_entity_instance.to_dict()
# create an instance of EvaluateCatalogEntity from a dict
evaluate_catalog_entity_from_dict = EvaluateCatalogEntity.from_dict(evaluate_catalog_entity_dict)
```
[[Back to Model list]](../README.md#documentation-for-models) [[Back to API list]](../README.md#documentation-for-api-endpoints) [[Back to README]](../README.md)


